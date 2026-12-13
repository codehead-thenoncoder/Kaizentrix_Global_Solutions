// Kaizentrix 3D Preloader Scene Controller:
// GLTFLoader + MeshoptDecoder, AgX, PMREM atrium reflections, NaN-scrubbed half-res bloom,
// adaptive quality tiers, responsive FOV for portrait/desktop, IntersectionObserver pause, clean dispose.
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import gsap from "gsap";
import { buildArchitecturalEnvironment } from "./environment.js";
import { FINISH, NAN_SCRUB } from "./post.js";
import { createQualityGovernor, initialTier, TIERS } from "./quality.js";
import { staticBatch } from "./batching.js";
import { createPreloaderTimeline } from "./preloaderTimeline.js";
import { createWingVectorTexture } from "./signageSvg.js";

export const CAMERA_PRESETS = {
  front:        { pos: new THREE.Vector3(0.0, 1.48, 7.85),  target: new THREE.Vector3(0.0, 1.88, -0.20) },
  brandingHero: { pos: new THREE.Vector3(0.0, 1.50, 7.85),  target: new THREE.Vector3(0.0, 1.84, -0.14) },
  branding:     { pos: new THREE.Vector3(0.0, 2.30, 3.20),  target: new THREE.Vector3(0.0, 2.38, 0.00) },
  green:        { pos: new THREE.Vector3(-1.90, 1.45, 5.35), target: new THREE.Vector3(-4.35, 1.50, 0.35) },
  blue:         { pos: new THREE.Vector3(1.90, 1.45, 5.35),  target: new THREE.Vector3(4.35, 1.50, 0.35) },
  overview:     { pos: new THREE.Vector3(3.15, 2.45, 8.10), target: new THREE.Vector3(0.0, 1.65, -0.30) },
};

const BASE_HFOV_RAD = 2 * Math.atan(18 / 18); // 90 deg horizontal FOV matching 18mm full-frame reference lens

export async function createPreloaderScene(canvas, options = {}) {
  const {
    modelUrl = "/models/kaizentrix-reception.glb",
    quality = "auto",
    debug = false,
    onLoadProgress = () => {},
    onSequenceProgress = () => {},
    onSequenceComplete = () => {},
    onPortalHover = () => {},
    onPortalNavigate = () => {},
    onStats = () => {},
  } = options;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------------------------------------------------------------- Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: "high-performance",
    stencil: false,
    preserveDrawingBuffer: debug,
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.AgXToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.info.autoReset = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(58, 16 / 9, 0.08, 120);
  camera.position.copy(CAMERA_PRESETS.front.pos);

  // ---------------------------------------------------------------- Environment & Lights
  const env = buildArchitecturalEnvironment(renderer);
  scene.background = env.background;
  scene.environment = env.environment;
  scene.environmentIntensity = 0.78;

  const hemiLight = new THREE.HemisphereLight(0xf4f8ff, 0x525e70, 0.88);
  scene.add(hemiLight);

  // Steep overhead architectural key light (bright corporate photography without front plaque glare)
  const keyLight = new THREE.DirectionalLight(0xfffaf2, 1.32);
  keyLight.position.set(0.8, 7.6, 3.2);
  keyLight.target.position.set(0, 0.2, -0.4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  Object.assign(keyLight.shadow.camera, { left: -9, right: 9, top: 8, bottom: -6, near: 0.5, far: 26 });
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.025;
  keyLight.shadow.autoUpdate = false;
  keyLight.shadow.needsUpdate = true;
  scene.add(keyLight, keyLight.target);

  // Calibrated ceiling bounce + left green / right blue doorway washes (elevated above sightline to avoid center glass glare)
  const ceilingFillLight = new THREE.PointLight(0xfffdf8, 7.5, 14, 1.4);
  ceilingFillLight.position.set(0.0, 3.65, 2.8);

  const greenWashLight = new THREE.PointLight(0x92c447, 10, 10, 1.5);
  greenWashLight.position.set(-4.8, 3.0, 1.4);

  const blueWashLight = new THREE.PointLight(0x1b7aff, 12, 10, 1.5);
  blueWashLight.position.set(4.8, 3.0, 1.4);

  // Downward-aimed portal SpotLights (vivid green/blue spill on marble floor & frames)
  const greenPortalLight = new THREE.SpotLight(0x92c447, 60, 13.5, Math.PI * 0.45, 0.85, 1.4);
  greenPortalLight.position.set(-5.0, 3.1, 0.65);
  greenPortalLight.target.position.set(-4.2, 0.0, 2.4);

  const bluePortalLight = new THREE.SpotLight(0x0a5aff, 66, 13.5, Math.PI * 0.45, 0.85, 1.4);
  bluePortalLight.position.set(5.0, 3.1, 0.65);
  bluePortalLight.target.position.set(4.2, 0.0, 2.4);

  scene.add(
    ceilingFillLight,
    greenWashLight,
    blueWashLight,
    greenPortalLight,
    greenPortalLight.target,
    bluePortalLight,
    bluePortalLight.target
  );

  // ---------------------------------------------------------------- Post Chain
  const governor = createQualityGovernor({
    initial: quality === "auto" ? initialTier(renderer) : ["eco", "balanced", "high"].indexOf(quality),
    locked: quality !== "auto",
    onChange: (t) => applyTier(t),
  });
  const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 0 });
  const composer = new EffectComposer(renderer, rt);
  composer.addPass(new RenderPass(scene, camera));
  composer.addPass(new ShaderPass(NAN_SCRUB));
  // High HDR threshold (1.38) blooms ONLY self-emissive LEDs/halos, keeping walls & marble crisp
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.14, 0.26, 1.38);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());
  const finishPass = new ShaderPass(FINISH);
  composer.addPass(finishPass);

  // ---------------------------------------------------------------- Model Load
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(modelUrl, (e) => {
    if (e.total) onLoadProgress(Math.min(1, e.loaded / e.total));
  });
  onLoadProgress(1);

  const model = gltf.scene;
  scene.add(model);

  // Calibrate WebGL materials: replace heavy MeshPhysicalMaterial clearcoat/specular shader lobes with
  // fast MeshStandardMaterial so D3D11/ANGLE ps_5_0 compiles in milliseconds without FXC 0x8007000e OOM.
  const stdCache = new Map();
  function toFastStandard(srcMat) {
    if (!srcMat) return null;
    if (stdCache.has(srcMat.uuid)) return stdCache.get(srcMat.uuid);
    if (!srcMat.isMeshPhysicalMaterial) {
      stdCache.set(srcMat.uuid, srcMat);
      return srcMat;
    }
    const std = new THREE.MeshStandardMaterial({
      name: srcMat.name,
      color: srcMat.color.clone(),
      map: srcMat.map,
      normalMap: srcMat.normalMap,
      normalScale: srcMat.normalScale ? srcMat.normalScale.clone() : new THREE.Vector2(1, 1),
      aoMap: srcMat.aoMap,
      aoMapIntensity: srcMat.aoMapIntensity ?? 1,
      roughnessMap: srcMat.roughnessMap,
      metalnessMap: srcMat.metalnessMap,
      roughness: srcMat.roughness,
      metalness: srcMat.metalness,
      emissive: srcMat.emissive ? srcMat.emissive.clone() : new THREE.Color(0x000000),
      emissiveMap: srcMat.emissiveMap,
      emissiveIntensity: srcMat.emissiveIntensity ?? 1,
      transparent: srcMat.transparent,
      opacity: srcMat.opacity,
      alphaTest: srcMat.alphaTest,
      side: srcMat.side,
      depthWrite: srcMat.depthWrite,
      envMapIntensity: srcMat.envMapIntensity ?? 1,
    });
    stdCache.set(srcMat.uuid, std);
    srcMat.dispose();
    return std;
  }

  const emissiveTargets = { halo: [], green: [], blue: [], downlights: [], office: [], branding: [] };
  const animatedNodes = [];
  const seenMats = new Set();
  const vectorTextures = [];
  const raycastTargets = [];
  let wingTalentMat = null;
  let wingDigitalMat = null;

  model.traverse((n) => {
    if (!n.isMesh) return;
    if (Array.isArray(n.material)) {
      n.material = n.material.map(toFastStandard);
    } else {
      n.material = toFastStandard(n.material);
    }
    const mat = n.material;
    if (!mat) return;
    const name = n.name || "";
    const mname = mat.name || "";

    const isGlass = /Glass_Partition|Door_Glass/.test(name) || /M_Glass/.test(mname);
    const isDecal = /KGS_Logo|Frosted|Branding_Logo/.test(name) || /KGS_Logo|Frosted/.test(mname);
    const isOpaqueBrandingSlab = /Branding_Plaque|Branding_Backlight|Branding_Frame|Branding_Standoffs/.test(name);
    const isHaloRing = /SM_Halo_/.test(name);
    const isEmissiveNode = /LED|Emit|Wing_Frame|Portal_Frame|Office_Light|Daylight|Bulbs|Backlight/.test(name);

    // Hide the solid white backing board & frame so center KGS logo sits cleanly directly on glass
    if (isOpaqueBrandingSlab) {
      n.visible = false;
      n.castShadow = false;
      n.receiveShadow = false;
      return;
    }

    const isLeftPortalMesh = /Portal_Frame_Left|Portal_LED_Green|Door_Glass_Left|Door_Hardware_Left|Door_Frosted_Left|Wing_Panel_Talent|Wing_Frame_Talent/.test(name);
    const isRightPortalMesh = /Portal_Frame_Right|Portal_LED_Blue|Door_Glass_Right|Door_Hardware_Right|Door_Frosted_Right|Wing_Panel_Digital|Wing_Frame_Digital/.test(name);
    const isCenterBlocker = /SM_Branding_|SM_Glass_Partition|SM_Partition_Mullions|SM_Planter_/.test(name);

    if (isEmissiveNode || isHaloRing || isLeftPortalMesh || isRightPortalMesh || isCenterBlocker) {
      animatedNodes.push(n);
    }

    if (isLeftPortalMesh) {
      n.userData.portalSide = "left";
      n.userData.portalRoute = "/student";
      n.userData.portalLabel = "Student Portal — Talent & Capability Solutions";
      raycastTargets.push(n);
    } else if (isRightPortalMesh) {
      n.userData.portalSide = "right";
      n.userData.portalRoute = "/business";
      n.userData.portalLabel = "Business Portal — Digital & Technology Solutions";
      raycastTargets.push(n);
    } else if (isCenterBlocker) {
      n.userData.portalSide = null;
      raycastTargets.push(n);
    }

    if (isGlass) {
      // Dark tint + low opacity gives crisp architectural specular reflections without milky diffuse haze
      mat.color.setRGB(0.14, 0.22, 0.28);
      mat.transparent = true;
      mat.depthWrite = false;
      mat.roughness = 0.07;
      mat.metalness = 0.15;
      mat.envMapIntensity = 0.72;
      mat.opacity = 0.068;
      n.castShadow = false;
      n.receiveShadow = false;
      n.renderOrder = 2;
    } else if (isDecal) {
      mat.transparent = true;
      mat.depthWrite = false;
      mat.side = THREE.DoubleSide;
      if (/KGS_Logo|Branding_Logo/.test(name) || /KGS_Logo/.test(mname)) {
        // Place logo flush onto upper center glass bay, clear of mullions & prominent from all distances
        n.position.y -= 0.02;
        n.position.z = 0.038;
        n.scale.multiplyScalar(0.98);
        if (mat.map && mat.map.image) {
          const img = mat.map.image;
          const rawW = img.width || img.videoWidth || 1024;
          const rawH = img.height || img.videoHeight || 680;
          const cw = Math.max(2048, rawW * 2);
          const ch = Math.round(cw * (rawH / rawW));
          const blurScale = cw / 1024;

          const srcCv = document.createElement("canvas");
          srcCv.width = cw;
          srcCv.height = ch;
          const srcCx = srcCv.getContext("2d");

          const embRawCv = document.createElement("canvas");
          embRawCv.width = cw;
          embRawCv.height = ch;
          const embRawCx = embRawCv.getContext("2d");

          const embCv = document.createElement("canvas");
          embCv.width = cw;
          embCv.height = ch;
          const embCx = embCv.getContext("2d");

          const txtCv = document.createElement("canvas");
          txtCv.width = cw;
          txtCv.height = ch;
          const txtCx = txtCv.getContext("2d");

          const txtBoldCv = document.createElement("canvas");
          txtBoldCv.width = cw;
          txtBoldCv.height = ch;
          const txtBoldCx = txtBoldCv.getContext("2d");

          const txtBlackCv = document.createElement("canvas");
          txtBlackCv.width = cw;
          txtBlackCv.height = ch;
          const txtBlackCx = txtBlackCv.getContext("2d");

          const txtHaloCv = document.createElement("canvas");
          txtHaloCv.width = cw;
          txtHaloCv.height = ch;
          const txtHaloCx = txtHaloCv.getContext("2d");

          const diffCv = document.createElement("canvas");
          diffCv.width = cw;
          diffCv.height = ch;
          const diffCx = diffCv.getContext("2d");

          const emisCv = document.createElement("canvas");
          emisCv.width = cw;
          emisCv.height = ch;
          const emisCx = emisCv.getContext("2d");

          if (srcCx && embRawCx && embCx && txtCx && txtBoldCx && txtBlackCx && txtHaloCx && diffCx && emisCx) {
            srcCx.imageSmoothingEnabled = true;
            srcCx.imageSmoothingQuality = "high";
            srcCx.drawImage(img, 0, 0, cw, ch);

            const idata = srcCx.getImageData(0, 0, cw, ch);
            const embData = embRawCx.createImageData(cw, ch);
            const splitY = Math.round(ch * 0.64);
            const d = idata.data;
            const ed = embData.data;

            for (let y = 0; y < splitY; y++) {
              for (let x = 0; x < cw; x++) {
                const p = (y * cw + x) * 4;
                const a = d[p + 3];
                if (a < 6) continue;
                const r = d[p], g = d[p + 1], b = d[p + 2];

                // Upper KGS Emblem: rich, deeply saturated blue & green (prevents AgX highlight bleaching)
                const avg = (r + g + b) / 3;
                const maxc = Math.max(r, g, b);
                const minc = Math.min(r, g, b);
                const chroma = maxc - minc;
                if (chroma < 26 && maxc > 170) {
                  ed[p] = 215;
                  ed[p + 1] = 236;
                  ed[p + 2] = 255;
                } else {
                  const satBoost = 1.52;
                  const lumGain = 0.96;
                  ed[p] = Math.max(0, Math.min(255, Math.round((avg + (r - avg) * satBoost) * lumGain)));
                  ed[p + 1] = Math.max(0, Math.min(255, Math.round((avg + (g - avg) * satBoost) * lumGain)));
                  ed[p + 2] = Math.max(0, Math.min(255, Math.round((avg + (b - avg) * satBoost) * lumGain)));
                }
                ed[p + 3] = a >= 55 ? 255 : Math.min(255, Math.round(a * 3.5));
              }
            }

            embRawCx.putImageData(embData, 0, 0);

            // Fit upper KGS emblem into top 52% so lower company text has ~2x larger vertical prominence
            embCx.imageSmoothingEnabled = true;
            embCx.imageSmoothingQuality = "high";
            const targetEmbH = Math.round(ch * 0.52);
            const targetEmbW = Math.round(cw * (targetEmbH / splitY));
            const embX = Math.round((cw - targetEmbW) / 2);
            embCx.drawImage(embRawCv, 0, 0, cw, splitY, embX, Math.round(ch * 0.01), targetEmbW, targetEmbH);

            // Render crisp, large, high-contrast vector wordmark & tagline in bottom 46%
            txtCx.fillStyle = "#000000";
            txtCx.textAlign = "center";
            txtCx.textBaseline = "middle";

            const titleSize = Math.round(ch * 0.088);
            txtCx.font = `800 ${titleSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            txtCx.fillText("KAIZENTRIX GLOBAL SOLUTIONS", cw * 0.5, ch * 0.63, cw * 0.92);

            const subSize = Math.round(ch * 0.056);
            txtCx.font = `700 ${subSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            const subText = "PRIVATE LIMITED";
            const subY = ch * 0.765;
            txtCx.fillText(subText, cw * 0.5, subY, cw * 0.58);
            const subWidth = Math.min(cw * 0.58, txtCx.measureText(subText).width);
            const ruleGap = cw * 0.03;
            const ruleSpan = cw * 0.14;
            const ruleH = Math.max(4, Math.round(ch * 0.0055));
            txtCx.fillRect(cw * 0.5 - subWidth * 0.5 - ruleGap - ruleSpan, subY - ruleH * 0.5, ruleSpan, ruleH);
            txtCx.fillRect(cw * 0.5 + subWidth * 0.5 + ruleGap, subY - ruleH * 0.5, ruleSpan, ruleH);

            const tagSize = Math.round(ch * 0.068);
            txtCx.font = `italic 600 ${tagSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            txtCx.fillText("Continuous Innovation, Global Impact", cw * 0.5, ch * 0.90, cw * 0.88);

            // Crisp sub-pixel stroke dilation so corporate name & tagline stay extra bold at lobby distance
            const strokePad = Math.max(1.25, cw / 920);
            for (const [ox, oy] of [
              [0, 0],
              [-strokePad, 0],
              [strokePad, 0],
              [0, -strokePad],
              [0, strokePad],
              [-strokePad * 0.7, -strokePad * 0.7],
              [strokePad * 0.7, strokePad * 0.7],
            ]) {
              txtBoldCx.drawImage(txtCv, ox, oy);
            }

            // Slightly wider opaque #000000 guard collar for emissiveMap so mipmaps never bleed white into black glyph cores
            const guardPad = Math.max(1.6, cw / 650);
            txtBlackCx.fillStyle = "rgba(0, 0, 0, 1)";
            for (const [ox, oy] of [
              [0, 0],
              [-guardPad, 0],
              [guardPad, 0],
              [0, -guardPad],
              [0, guardPad],
              [-guardPad, -guardPad],
              [guardPad, -guardPad],
              [-guardPad, guardPad],
              [guardPad, guardPad],
            ]) {
              txtBlackCx.drawImage(txtBoldCv, ox, oy);
            }

            // Pure white halo stencil for concentrated backlit "inlight" rim around black lettering
            txtHaloCx.fillStyle = "rgba(255, 255, 255, 1)";
            txtHaloCx.fillRect(0, 0, cw, ch);
            txtHaloCx.globalCompositeOperation = "destination-in";
            txtHaloCx.drawImage(txtBoldCv, 0, 0);

            // Diffuse map: white outer backlight aura + 100% opaque saturated KGS mark & solid black letters on top
            diffCx.save();
            diffCx.shadowColor = "rgba(220, 242, 255, 0.92)";
            diffCx.shadowBlur = 8 * blurScale;
            diffCx.drawImage(embCv, 0, 0);
            diffCx.shadowColor = "rgba(255, 255, 255, 0.96)";
            diffCx.shadowBlur = 10 * blurScale;
            diffCx.drawImage(txtHaloCv, 0, 0);
            diffCx.shadowBlur = 4 * blurScale;
            diffCx.drawImage(txtHaloCv, 0, 0);
            diffCx.restore();
            diffCx.drawImage(embCv, 0, 0);
            diffCx.drawImage(txtBoldCv, 0, 0);

            // Emissive map: vivid luminous KGS mark + outer-only white backlight glow, zero emission on black letters & guard collar
            emisCx.save();
            emisCx.shadowColor = "rgba(180, 228, 255, 0.86)";
            emisCx.shadowBlur = 7 * blurScale;
            emisCx.drawImage(embCv, 0, 0);
            emisCx.shadowColor = "rgba(215, 238, 255, 0.85)";
            emisCx.shadowBlur = 12 * blurScale;
            emisCx.drawImage(txtHaloCv, 0, 0);
            emisCx.restore();
            emisCx.drawImage(embCv, 0, 0);
            emisCx.drawImage(txtBlackCv, 0, 0);

            const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
            const diffTex = new THREE.CanvasTexture(diffCv);
            diffTex.colorSpace = THREE.SRGBColorSpace;
            diffTex.flipY = mat.map.flipY;
            diffTex.anisotropy = maxAniso;
            diffTex.needsUpdate = true;

            const emisTex = new THREE.CanvasTexture(emisCv);
            emisTex.colorSpace = THREE.SRGBColorSpace;
            emisTex.flipY = mat.map.flipY;
            emisTex.anisotropy = maxAniso;
            emisTex.needsUpdate = true;

            vectorTextures.push(diffTex, emisTex);
            mat.map.dispose();
            mat.emissiveMap?.dispose();
            mat.map = diffTex;
            mat.emissiveMap = emisTex;
          }
        }
        mat.alphaTest = 0.02;
        mat.color.setRGB(1.0, 1.0, 1.0);
        mat.emissive.setRGB(1.0, 1.0, 1.0);
        if (!mat.emissiveMap) mat.emissiveMap = mat.map;
        // 1.12 keeps rich blue/green luminance bright without clipping into white in AgX or hitting bloom threshold
        mat.emissiveIntensity = 1.12;
        mat.roughness = 0.90;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.0;
        mat.needsUpdate = true;
        emissiveTargets.branding.push({ mat, base: 1.12 });
      } else {
        mat.alphaTest = 0.02;
        mat.roughness = 0.45;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.12;
      }
      n.castShadow = false;
      n.receiveShadow = false;
      n.renderOrder = 3;
    } else {
      n.castShadow = !/Floor_Marble|Branding_/.test(name);
      n.receiveShadow = true;
      if (/Floor_Marble/.test(name)) {
        mat.metalness = 0.05;
        mat.envMapIntensity = 1.25;
      }
      if (/Planter_Leaves/.test(name)) {
        mat.side = THREE.DoubleSide;
      }
      if (/Signage_Plaque/.test(mname)) {
        mat.color.setRGB(0.95, 0.96, 0.98);
        mat.emissive.setRGB(0.95, 0.97, 1.0);
        mat.emissiveIntensity = 0.18;
        mat.roughness = 0.58;
        mat.envMapIntensity = 0.08;
      }
      if (/Wing_Talent|Wing_Digital/.test(mname)) {
        const side = /Talent/.test(mname) ? "left" : "right";
        const vecTex = createWingVectorTexture(side, renderer, mat.map);
        vectorTextures.push(vecTex);
        mat.map?.dispose();
        mat.emissiveMap?.dispose();
        mat.map = vecTex;
        mat.emissiveMap = vecTex;
        mat.emissive.setRGB(1, 1, 1);
        mat.emissiveIntensity = 0.08;
        mat.roughness = 0.84;
        mat.envMapIntensity = 0.04;
        mat.needsUpdate = true;
        if (side === "left") wingTalentMat = mat;
        else wingDigitalMat = mat;
      }
    }

    if (!seenMats.has(mat.uuid) && mat.emissiveIntensity > 0) {
      seenMats.add(mat.uuid);
      const isAccentedGlow =
        /Halo_Emit|Rings|Portal_LED_Green|Portal_LED_Blue|Downlight|Pendant_Bulb/.test(name) ||
        /Rings|LED_Green|LED_Blue|Wing_Trim_Green|Wing_Trim_Blue/.test(mname);
      const entry = { mat, base: mat.emissiveIntensity * (isAccentedGlow ? 1.45 : 1.0) };
      if (/Halo_Emit/.test(name) || /Rings/.test(mname)) emissiveTargets.halo.push(entry);
      else if (/Wing_Talent|Wing_Digital/.test(mname)) {
        // Wing graphic surfaces keep fixed emissive readability; portal LEDs & trims highlight on hover
      }
      else if (/Green|Talent/.test(name) || /Green|Wing_Trim_Green/.test(mname)) emissiveTargets.green.push(entry);
      else if (/Blue|Digital/.test(name) || /Blue|Wing_Trim_Blue/.test(mname)) emissiveTargets.blue.push(entry);
      else if (/Branding_Backlight/.test(name) || /Signage_Backlight/.test(mname)) emissiveTargets.branding.push(entry);
      else if (/Downlight|Pendant_Bulb/.test(name)) emissiveTargets.downlights.push(entry);
      else if (/Office_Light|Daylight|Screen/.test(name) || /OfficePanels|Daylight/.test(mname)) emissiveTargets.office.push(entry);
    }
  });

  // ---------------------------------------------------------------- Dedicated Non-Overlapping Portal Interaction Groups
  // Invisible hit volumes follow the exact doorway + curved wing silhouettes, strictly clear of central KGS branding.
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitGeos = [];

  function addHitBox(group, name, center, size, rotY, side, route, label) {
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2]);
    hitGeos.push(geo);
    const m = new THREE.Mesh(geo, hitMat);
    m.name = name;
    m.position.set(center[0], center[1], center[2]);
    if (rotY) m.rotation.y = rotY;
    m.userData.portalSide = side;
    m.userData.portalRoute = route;
    m.userData.portalLabel = label;
    group.add(m);
    raycastTargets.push(m);
    return m;
  }

  const studentGroup = new THREE.Group();
  studentGroup.name = "Portal_Student_InteractionGroup";
  studentGroup.userData.portalSide = "left";
  studentGroup.userData.portalRoute = "/student";
  const splayRad = (14 * Math.PI) / 180;
  // Left doorway entrance + Talent & Capability wing stepped silhouette (X <= -1.14, clear of central branding)
  addHitBox(studentGroup, "Hit_Student_Doorway", [-5.50, 1.58, 0.32], [2.46, 3.16, 0.72], -splayRad, "left", "/student", "Student Portal");
  addHitBox(studentGroup, "Hit_Student_Wing_Outer", [-3.35, 1.22, 0.08], [1.55, 2.40, 0.22], 0, "left", "/student", "Student Portal");
  addHitBox(studentGroup, "Hit_Student_Wing_Inner", [-1.86, 0.82, 0.08], [1.44, 1.60, 0.22], 0, "left", "/student", "Student Portal");

  const businessGroup = new THREE.Group();
  businessGroup.name = "Portal_Business_InteractionGroup";
  businessGroup.userData.portalSide = "right";
  businessGroup.userData.portalRoute = "/business";
  // Right doorway entrance + Digital & Technology wing stepped silhouette (X >= +1.14, clear of central branding)
  addHitBox(businessGroup, "Hit_Business_Doorway", [5.50, 1.58, 0.32], [2.46, 3.16, 0.72], splayRad, "right", "/business", "Business Portal");
  addHitBox(businessGroup, "Hit_Business_Wing_Outer", [3.35, 1.22, 0.08], [1.55, 2.40, 0.22], 0, "right", "/business", "Business Portal");
  addHitBox(businessGroup, "Hit_Business_Wing_Inner", [1.86, 0.82, 0.08], [1.44, 1.60, 0.22], 0, "right", "/business", "Business Portal");

  scene.add(studentGroup, businessGroup);

  // Merge static architectural meshes sharing materials cleanly (excluding emissive & transparent meshes)
  const batchStats = staticBatch(model, { animatedNodes, cellSize: 8 });

  // ---------------------------------------------------------------- Orbit Controls (Bounded Inside Lobby)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 2.0;
  controls.maxDistance = 9.0;
  controls.minPolarAngle = Math.PI * 0.28;
  controls.maxPolarAngle = Math.PI * 0.505;
  controls.minAzimuthAngle = -Math.PI * 0.34;
  controls.maxAzimuthAngle = Math.PI * 0.34;
  controls.panSpeed = 0.55;
  controls.enabled = false; // enabled automatically on preloader settle or skip

  // ---------------------------------------------------------------- Sizing + Adaptive Quality
  let tierSettings = governor.settings;
  function heroPoseForViewport() {
    const aspect = camera.aspect || (canvas.clientWidth / Math.max(1, canvas.clientHeight)) || (16 / 9);
    const base = CAMERA_PRESETS.brandingHero;
    if (aspect >= 1.15) {
      // Wide/short desktop browser windows keep chandelier headroom & both corner planters comfortably inside viewport
      const wideExtra = THREE.MathUtils.clamp((aspect - 1.78) * 1.15, 0, 0.72);
      return {
        pos: new THREE.Vector3(base.pos.x, base.pos.y, base.pos.z + wideExtra),
        target: base.target.clone(),
      };
    }
    // On tablet/mobile portrait screens, pull back cleanly within lobby bounds (Z<=8.85) so both portals & wings stay clickable
    const t = THREE.MathUtils.clamp((1.15 - aspect) / 0.70, 0, 1);
    return {
      pos: new THREE.Vector3(0.0, THREE.MathUtils.lerp(base.pos.y, 1.52, t), THREE.MathUtils.lerp(base.pos.z, 8.85, t)),
      target: new THREE.Vector3(0.0, THREE.MathUtils.lerp(base.target.y, 1.82, t), base.target.z),
    };
  }

  function updateCameraProjection(w, h) {
    const aspect = w / h;
    const halfFovH = Math.atan(Math.tan(BASE_HFOV_RAD * 0.5) * Math.max(1.0, 1.38 / Math.max(aspect, 0.45)));
    const vFov = 2 * Math.atan(Math.tan(halfFovH) / Math.max(aspect, 0.45));
    const minDesktopFov = aspect >= 1.4 ? 56 : 50;
    camera.fov = THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(vFov), minDesktopFov, 108);
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }

  function resize() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const pr = Math.min(window.devicePixelRatio || 1, tierSettings.pixelRatio);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(pr);
    composer.setSize(w, h);
    bloomPass.resolution.set(Math.max(1, w * pr * 0.5), Math.max(1, h * pr * 0.5));
    updateCameraProjection(w, h);
  }

  function applyTier(t) {
    tierSettings = t;
    for (const buf of [composer.renderTarget1, composer.renderTarget2]) {
      if (buf && buf.samples !== t.msaa) {
        buf.samples = t.msaa;
        buf.dispose();
      }
    }
    bloomPass.enabled = t.bloom;
    keyLight.castShadow = t.shadows;
    keyLight.shadow.needsUpdate = true;
    resize();
    governor.reset();
  }

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  applyTier(governor.settings);

  // Compile all GPU shaders asynchronously before first revealed frame -> zero stutter on intro!
  await renderer.compileAsync(scene, camera);

  // ---------------------------------------------------------------- GSAP Preloader Timeline
  let timelineComplete = false;
  const seq = createPreloaderTimeline({
    camera,
    controls,
    finishPass,
    bloomPass,
    lights: {
      hemiLight,
      keyLight,
      ceilingFillLight,
      greenWashLight,
      blueWashLight,
      greenPortalLight,
      bluePortalLight,
      scene,
    },
    emissiveTargets,
    heroPose: heroPoseForViewport(),
    reducedMotion,
    onProgressUpdate: onSequenceProgress,
    onComplete() {
      timelineComplete = true;
      controls.enabled = true;
      onSequenceComplete();
    },
  });

  // Start GSAP preloader automatically once compiled!
  seq.timeline.play(0);

  // ---------------------------------------------------------------- Portal Hover, Focus & Direct Navigation
  let hoveredPortal = null;
  let navigating = false;
  const baseGreenSpot = greenPortalLight.intensity;
  const baseBlueSpot = bluePortalLight.intensity;
  const baseWingGlow = 0.08;
  const hoverState = { greenMul: 1, blueMul: 1, wingLeftGlow: baseWingGlow, wingRightGlow: baseWingGlow, focusX: 0 };
  let hoverTween = null;

  function isInteractive() {
    return !navigating && (timelineComplete || seq.timeline.progress() >= 0.85);
  }

  function applyPortalLightState() {
    greenPortalLight.intensity = baseGreenSpot * hoverState.greenMul;
    bluePortalLight.intensity = baseBlueSpot * hoverState.blueMul;
    for (const item of emissiveTargets.green) item.mat.emissiveIntensity = item.base * hoverState.greenMul;
    for (const item of emissiveTargets.blue) item.mat.emissiveIntensity = item.base * hoverState.blueMul;
    if (wingTalentMat) wingTalentMat.emissiveIntensity = hoverState.wingLeftGlow;
    if (wingDigitalMat) wingDigitalMat.emissiveIntensity = hoverState.wingRightGlow;
  }

  function setHoveredPortal(side) {
    if (!isInteractive()) return;
    const next = side === "left" || side === "right" ? side : null;
    if (next === hoveredPortal) return;
    hoveredPortal = next;
    canvas.style.cursor = next ? "pointer" : "grab";
    onPortalHover?.(next);

    hoverTween?.kill();
    // Hovering green produces green feedback ONLY; hovering blue produces blue feedback ONLY.
    const targetGreen = next === "left" ? 1.48 : 1.0;
    const targetBlue = next === "right" ? 1.48 : 1.0;
    const targetWingL = next === "left" ? 0.16 : baseWingGlow;
    const targetWingR = next === "right" ? 0.16 : baseWingGlow;
    const targetX = next === "left" ? -0.35 : next === "right" ? 0.35 : 0.0;

    hoverTween = gsap.to(hoverState, {
      greenMul: targetGreen,
      blueMul: targetBlue,
      wingLeftGlow: targetWingL,
      wingRightGlow: targetWingR,
      focusX: targetX,
      duration: reducedMotion ? 0.01 : 0.30,
      ease: "power2.out",
      onUpdate() {
        applyPortalLightState();
        controls.target.x = hoverState.focusX;
        controls.update();
      },
    });
  }

  function enterPortal(side, onDone) {
    if (navigating || (side !== "left" && side !== "right")) return;
    const isLeft = side === "left";
    const route = isLeft ? "/student" : "/business";
    navigating = true;
    hoveredPortal = side;
    canvas.style.cursor = "wait";
    seq.timeline.pause();
    flyTween?.kill();
    hoverTween?.kill();
    controls.enabled = false;

    const endPos = isLeft ? new THREE.Vector3(-3.35, 1.52, 2.30) : new THREE.Vector3(3.35, 1.52, 2.30);
    const endTgt = isLeft ? new THREE.Vector3(-5.05, 1.52, -0.45) : new THREE.Vector3(5.05, 1.52, -0.45);
    const s = {
      px: camera.position.x, py: camera.position.y, pz: camera.position.z,
      tx: controls.target.x, ty: controls.target.y, tz: controls.target.z,
    };
    const tlNav = gsap.timeline({
      onComplete() {
        onDone?.(route, side);
        onPortalNavigate?.(route, side);
      },
    });
    tlNav
      .to(hoverState, {
        greenMul: isLeft ? 1.75 : 1.0,
        blueMul: isLeft ? 1.0 : 1.75,
        duration: reducedMotion ? 0.01 : 0.40,
        onUpdate: applyPortalLightState,
      }, 0)
      .to(s, {
        px: endPos.x, py: endPos.y, pz: endPos.z,
        tx: endTgt.x, ty: endTgt.y, tz: endTgt.z,
        duration: reducedMotion ? 0.05 : 0.72,
        ease: "power2.inOut",
        onUpdate() {
          camera.position.set(s.px, s.py, s.pz);
          controls.target.set(s.tx, s.ty, s.tz);
          controls.update();
        },
      }, 0)
      .to(finishPass.uniforms.uFade, {
        value: 1,
        duration: reducedMotion ? 0.05 : 0.42,
        ease: "power2.in",
      }, reducedMotion ? 0.02 : 0.38);
  }

  // Raycast pointer hover & click/tap against physical 3D meshes + stepped hit volumes + center blockers
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let downPos = null;

  function hitTestPortal(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects(raycastTargets, false);
    if (!hits.length) return null;
    // Closest surface wins: central KGS branding / center glass / mullions return null and block portal triggers.
    return hits[0].object.userData.portalSide || null;
  }

  const onPointerMove = (e) => {
    if (!isInteractive()) return;
    setHoveredPortal(hitTestPortal(e.clientX, e.clientY));
  };
  const onPointerDown = (e) => {
    downPos = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = (e) => {
    if (!downPos || !isInteractive()) {
      downPos = null;
      return;
    }
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    downPos = null;
    if (dist > 10) return;
    const hit = hitTestPortal(e.clientX, e.clientY);
    if (hit) enterPortal(hit);
  };
  const onPointerLeave = () => setHoveredPortal(null);

  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerLeave);

  // ---------------------------------------------------------------- Render Loop + Visibility Pause
  const timer = new THREE.Timer();
  timer.connect(document);
  let visible = true;
  let running = true;
  let elapsed = 0;
  let lastNow = 0;
  let frameCount = 0;

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  io.observe(canvas);

  const statsAcc = { frames: 0, t: 0 };

  function renderFrame(now, fixedDt) {
    timer.update(now);
    const dt = fixedDt ?? Math.min(timer.getDelta(), 0.1);
    elapsed += dt;
    frameCount++;

    finishPass.uniforms.uTime.value = elapsed;

    if (timelineComplete && controls.enabled && !navigating) {
      controls.update(dt);
    }

    // All scene meshes are static; render shadow map once after load (halves GPU triangle load per frame!)
    if (keyLight.castShadow && frameCount === 1) {
      keyLight.shadow.needsUpdate = true;
    }

    renderer.info.reset();
    composer.render(dt);
  }

  function tick(now) {
    if (!running) return;
    requestAnimationFrame(tick);
    if (!visible || document.hidden) {
      lastNow = 0;
      return;
    }
    const interval = lastNow ? now - lastNow : 0;
    lastNow = now;
    governor.sample(interval);
    renderFrame(now);

    statsAcc.frames++;
    statsAcc.t += interval;
    if (statsAcc.t >= 450) {
      onStats({
        fps: Math.round((statsAcc.frames * 1000) / statsAcc.t),
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        tier: tierSettings.name,
        batchStats,
      });
      statsAcc.frames = 0;
      statsAcc.t = 0;
    }
  }
  requestAnimationFrame(tick);

  let flyTween = null;
  function flyTo(presetName = "brandingHero") {
    const p = presetName === "brandingHero"
      ? heroPoseForViewport()
      : (CAMERA_PRESETS[presetName] || heroPoseForViewport());
    seq.timeline.pause();
    if (!timelineComplete) {
      seq.skip();
    }
    controls.enabled = true;
    flyTween?.kill();
    const s = {
      px: camera.position.x, py: camera.position.y, pz: camera.position.z,
      tx: controls.target.x, ty: controls.target.y, tz: controls.target.z,
    };
    flyTween = gsap.to(s, {
      px: p.pos.x, py: p.pos.y, pz: p.pos.z,
      tx: p.target.x, ty: p.target.y, tz: p.target.z,
      duration: reducedMotion ? 0.01 : 1.05,
      ease: "power3.inOut",
      onUpdate() {
        camera.position.set(s.px, s.py, s.pz);
        controls.target.set(s.tx, s.ty, s.tz);
        controls.update();
      },
    });
  }

  const api = {
    renderer,
    scene,
    camera,
    controls,
    composer,
    governor,
    batchStats,
    setHoveredPortal,
    enterPortal,
    replay() {
      flyTween?.kill();
      hoverTween?.kill();
      navigating = false;
      hoveredPortal = null;
      hoverState.greenMul = 1;
      hoverState.blueMul = 1;
      hoverState.focusX = 0;
      timelineComplete = false;
      controls.enabled = false;
      seq.replay();
    },
    skip() {
      flyTween?.kill();
      navigating = false;
      seq.skip();
      timelineComplete = true;
      controls.enabled = true;
    },
    seek(p) {
      flyTween?.kill();
      navigating = false;
      seq.seek(p);
      timelineComplete = p >= 0.999;
      controls.enabled = timelineComplete;
    },
    exit(onDone) {
      flyTween?.kill();
      hoverTween?.kill();
      controls.enabled = false;
      seq.exit(onDone);
    },
    flyTo,
    setQuality(name) {
      const idx = ["eco", "balanced", "high"].indexOf(name.toLowerCase());
      if (idx >= 0) applyTier(TIERS[idx]);
    },
    frame(n = 1, dt = 1 / 60) {
      for (let i = 0; i < n; i++) renderFrame(performance.now(), dt);
    },
    stats() {
      return {
        fps: statsAcc.t ? Math.round((statsAcc.frames * 1000) / statsAcc.t) : 60,
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        tier: tierSettings.name,
        batchStats,
        timelineProgress: seq.timeline.progress(),
      };
    },
    dispose() {
      running = false;
      flyTween?.kill();
      hoverTween?.kill();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      seq.dispose();
      ro.disconnect();
      io.disconnect();
      controls.dispose();
      timer.dispose();
      composer.dispose();
      rt.dispose();
      env.dispose();
      hitGeos.forEach((g) => g.dispose());
      hitMat.dispose();
      for (const vt of vectorTextures) vt.dispose();
      scene.traverse((n) => {
        n.geometry?.dispose();
        const mats = Array.isArray(n.material) ? n.material : [n.material];
        for (const m of mats) {
          if (!m) continue;
          for (const v of Object.values(m)) {
            if (v && v.isTexture) v.dispose();
          }
          m.dispose();
        }
      });
      renderer.dispose();
    },
  };

  if (debug) window.__viewer = api;
  return api;
}
