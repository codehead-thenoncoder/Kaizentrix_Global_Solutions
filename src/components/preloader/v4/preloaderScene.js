/**
 * @file 3D Reception Preloader Scene Controller
 * @module src/components/preloader/v4/preloaderScene
 * @description Three.js WebGL controller managing GLB reception lobby, walk/point rig, lip-sync audio & portals.
 */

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
    onVoiceStateChange = () => {},
    onStats = () => {},
  } = options;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Kick off audio + word-boundary JSON prefetch immediately in parallel with model download (zero start delay)
  let disposed = false;
  let voiceBlobUrl = null;
  const voiceAudio = new Audio();
  voiceAudio.preload = "auto";
  const prefetchedJsonPromise = fetch("/audio/concierge-intro.json")
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  const prefetchedMp3Promise = fetch("/audio/concierge-intro.mp3")
    .then((r) => (r.ok ? r.blob() : null))
    .then((blob) => {
      if (disposed) return;
      if (blob) {
        voiceBlobUrl = URL.createObjectURL(blob);
        voiceAudio.src = voiceBlobUrl;
        voiceAudio.load();
      } else {
        voiceAudio.src = "/audio/concierge-intro.mp3";
      }
    })
    .catch(() => {
      if (!disposed) voiceAudio.src = "/audio/concierge-intro.mp3";
    });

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

  // Calibrated ceiling bounce + left green / right blue doorway washes (positioned forward away from Z=0 wall to avoid wall hotspots)
  const ceilingFillLight = new THREE.PointLight(0xfffdf8, 6.2, 16, 1.4);
  ceilingFillLight.position.set(0.0, 3.65, 4.35);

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

  // Separate outward interior lights positioned inside doorway sightlines for Left (HTD Lab) & Right (Company Profile) rooms
  const roomLeftLight = new THREE.PointLight(0xd2f5d8, 28, 19, 1.25);
  roomLeftLight.position.set(-8.10, 3.25, -3.20);

  const roomRightLight = new THREE.PointLight(0xd0e2ff, 30, 19, 1.25);
  roomRightLight.position.set(8.10, 3.25, -3.20);

  // Soft front reception key wash angled onto concierge & desk (cleanly forward of Z=0 wall)
  const receptionLight = new THREE.PointLight(0xfffcf8, 5.2, 7.5, 1.45);
  receptionLight.position.set(0.0, 2.05, 2.15);

  scene.add(
    ceilingFillLight,
    greenWashLight,
    blueWashLight,
    greenPortalLight,
    greenPortalLight.target,
    bluePortalLight,
    bluePortalLight.target,
    roomLeftLight,
    roomRightLight,
    receptionLight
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
    const isBrandingWall = /Branding_Plaque|Branding_Frame|Branding_Standoffs/.test(name);
    const isBrandingBacklight = /Branding_Backlight/.test(name);
    const isHaloRing = /SM_Halo_/.test(name);
    const isEmissiveNode = /LED|Emit|Wing_Frame|Portal_Frame|Office_Light|Daylight|Bulbs|Backlight|Screen|MonScreen|Badge/.test(name);

    // Hide raw backlight glare card for clean architectural plaque look matching reference render
    if (isBrandingBacklight) {
      n.visible = false;
      n.castShadow = false;
      n.receiveShadow = false;
      return;
    }

    if (isBrandingWall) {
      n.visible = true;
      n.castShadow = true;
      n.receiveShadow = true;
      if (/Branding_Plaque/.test(name)) {
        // Ultra-matte clean alabaster architectural backplate matching Image 2 (zero hotspot glare)
        mat.color.setRGB(0.94, 0.96, 0.98);
        mat.emissive.setRGB(0.92, 0.95, 0.98);
        mat.emissiveIntensity = 0.06;
        mat.roughness = 0.95;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.06;
        mat.transparent = false;
        mat.depthWrite = true;
        n.renderOrder = 1;
      } else {
        // Clean brushed silver metallic border & standoffs (satin matte so no hotspot forms)
        mat.color.setRGB(0.76, 0.80, 0.86);
        mat.roughness = 0.58;
        mat.metalness = 0.42;
        mat.envMapIntensity = 0.25;
      }
      mat.needsUpdate = true;
    }

    const isLeftPortalMesh = /Portal_Frame_Left|Portal_LED_Green|Door_Glass_Left|Door_Hardware_Left|Door_Frosted_Left|Wing_Panel_Talent|Wing_Frame_Talent|Portal_HeaderFrame_Left|Portal_HeaderGlow_Left|Portal_HeaderSign_Left/.test(name);
    const isRightPortalMesh = /Portal_Frame_Right|Portal_LED_Blue|Door_Glass_Right|Door_Hardware_Right|Door_Frosted_Right|Wing_Panel_Digital|Wing_Frame_Digital|Portal_HeaderFrame_Right|Portal_HeaderGlow_Right|Portal_HeaderSign_Right/.test(name);
    const isCenterBlocker = /SM_Branding_|SM_Center_|SM_Reception_|SM_Receptionist_|SM_Room_Divider|SM_Planter_/.test(name);

    if (n.isSkinnedMesh || /SM_Receptionist_Concierge/.test(name)) {
      n.frustumCulled = false;
    }

    if (isEmissiveNode || isHaloRing || isLeftPortalMesh || isRightPortalMesh || isCenterBlocker) {
      animatedNodes.push(n);
    }

    if (isLeftPortalMesh) {
      n.userData.portalSide = "left";
      n.userData.portalRoute = "/student";
      n.userData.portalLabel = "HTD: Talent & Capability Solutions";
      raycastTargets.push(n);
    } else if (isRightPortalMesh) {
      n.userData.portalSide = "right";
      n.userData.portalRoute = "/business";
      n.userData.portalLabel = "Company Profile: Digital & Technology Solutions";
      raycastTargets.push(n);
    } else if (isCenterBlocker) {
      n.userData.portalSide = null;
      raycastTargets.push(n);
    }

    if (isGlass) {
      // Ultra-clear architectural glass so separated back room furniture is clearly visible through both doors
      mat.color.setRGB(0.12, 0.18, 0.24);
      mat.transparent = true;
      mat.depthWrite = false;
      mat.roughness = 0.06;
      mat.metalness = 0.10;
      mat.envMapIntensity = 0.42;
      mat.opacity = 0.032;
      n.castShadow = false;
      n.receiveShadow = false;
      n.renderOrder = 2;
    } else if (isDecal) {
      mat.transparent = true;
      mat.depthWrite = false;
      mat.side = THREE.DoubleSide;
      if (/KGS_Logo|Branding_Logo/.test(name) || /KGS_Logo/.test(mname)) {
        // Mount crisp center KGS sign cleanly proud of clean light SM_Branding_Plaque (+0.069)
        n.position.z = 0.076;
        n.scale.multiplyScalar(1.03);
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

          const diffCv = document.createElement("canvas");
          diffCv.width = cw;
          diffCv.height = ch;
          const diffCx = diffCv.getContext("2d");

          const emisCv = document.createElement("canvas");
          emisCv.width = cw;
          emisCv.height = ch;
          const emisCx = emisCv.getContext("2d");

          if (srcCx && embRawCx && embCx && txtCx && txtBoldCx && diffCx && emisCx) {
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

                // Upper KGS Emblem: rich deeply saturated blue & green (sharp contrast on clean light plaque)
                const avg = (r + g + b) / 3;
                const maxc = Math.max(r, g, b);
                const minc = Math.min(r, g, b);
                const chroma = maxc - minc;
                if (chroma < 26 && maxc > 165) {
                  ed[p] = 175;
                  ed[p + 1] = 196;
                  ed[p + 2] = 216;
                } else {
                  const satBoost = 1.50;
                  const lumGain = 0.94;
                  ed[p] = Math.max(0, Math.min(255, Math.round((avg + (r - avg) * satBoost) * lumGain)));
                  ed[p + 1] = Math.max(0, Math.min(255, Math.round((avg + (g - avg) * satBoost) * lumGain)));
                  ed[p + 2] = Math.max(0, Math.min(255, Math.round((avg + (b - avg) * satBoost) * lumGain)));
                }
                ed[p + 3] = a >= 50 ? 255 : Math.min(255, Math.round(a * 3.6));
              }
            }

            embRawCx.putImageData(embData, 0, 0);

            // Fit upper KGS emblem cleanly inside top 52%
            embCx.imageSmoothingEnabled = true;
            embCx.imageSmoothingQuality = "high";
            const targetEmbH = Math.round(ch * 0.52);
            const targetEmbW = Math.round(cw * (targetEmbH / splitY));
            const embX = Math.round((cw - targetEmbW) / 2);
            embCx.drawImage(embRawCv, 0, 0, cw, splitY, embX, Math.round(ch * 0.01), targetEmbW, targetEmbH);

            // Render crisp dark slate/navy lettering (#0B1728) matching Image 2 (razor-sharp, zero bloom smear!)
            txtCx.fillStyle = "#0B1728";
            txtCx.textAlign = "center";
            txtCx.textBaseline = "middle";

            const titleSize = Math.round(ch * 0.090);
            txtCx.font = `800 ${titleSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            txtCx.fillText("KAIZENTRIX GLOBAL SOLUTIONS", cw * 0.5, ch * 0.625, cw * 0.92);

            const subSize = Math.round(ch * 0.056);
            txtCx.font = `700 ${subSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            const subText = "PRIVATE LIMITED";
            const subY = ch * 0.76;
            txtCx.fillStyle = "#334155";
            txtCx.fillText(subText, cw * 0.5, subY, cw * 0.58);
            const subWidth = Math.min(cw * 0.58, txtCx.measureText(subText).width);
            const ruleGap = cw * 0.03;
            const ruleSpan = cw * 0.14;
            const ruleH = Math.max(4, Math.round(ch * 0.005));
            txtCx.fillStyle = "#64748B";
            txtCx.fillRect(cw * 0.5 - subWidth * 0.5 - ruleGap - ruleSpan, subY - ruleH * 0.5, ruleSpan, ruleH);
            txtCx.fillRect(cw * 0.5 + subWidth * 0.5 + ruleGap, subY - ruleH * 0.5, ruleSpan, ruleH);

            const tagSize = Math.round(ch * 0.068);
            txtCx.fillStyle = "#1E293B";
            txtCx.font = `italic 600 ${tagSize}px "Inter", "Segoe UI", system-ui, -apple-system, sans-serif`;
            txtCx.fillText("Continuous Innovation, Global Impact", cw * 0.5, ch * 0.895, cw * 0.90);

            // Crisp sub-pixel stroke dilation for bold edge legibility at lobby distance
            const strokePad = Math.max(1.2, cw / 960);
            for (const [ox, oy] of [
              [0, 0],
              [-strokePad, 0],
              [strokePad, 0],
              [0, -strokePad],
              [0, strokePad],
            ]) {
              txtBoldCx.drawImage(txtCv, ox, oy);
            }

            // Diffuse map: saturated KGS mark + razor-sharp solid dark lettering on bright architectural plaque
            diffCx.drawImage(embCv, 0, 0);
            diffCx.drawImage(txtBoldCv, 0, 0);

            // Emissive map: illuminate colored KGS emblem & subtle glow ONLY; keep letters unblurred dark so edges stay sharp!
            emisCx.drawImage(embCv, 0, 0);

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
        mat.emissiveIntensity = 0.62;
        mat.roughness = 0.85;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.0;
        mat.needsUpdate = true;
        emissiveTargets.branding.push({ mat, base: 0.62 });
      } else {
        // Etched door emblem decals: keep icon crisp while letting interior rooms shine clearly through doors
        mat.alphaTest = 0.14;
        mat.opacity = 0.72;
        mat.roughness = 0.45;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.12;
      }
      n.castShadow = false;
      n.receiveShadow = false;
      n.renderOrder = 3;
    } else {
      n.castShadow = !/Floor_Marble|Branding_|LED|MonScreen|Screen|RoomL_Floor|RoomR_Floor/.test(name);
      n.receiveShadow = true;
      if (/Floor_Marble/.test(name)) {
        mat.metalness = 0.05;
        mat.envMapIntensity = 1.25;
      }
      if (/Planter_Leaves/.test(name)) {
        mat.side = THREE.DoubleSide;
      }
      if (/Center_Alcove_Backing/.test(name)) {
        // Clean light brushed silver-slate matte alcove matching Image 2 (zero specular orb)
        mat.color.setRGB(0.84, 0.88, 0.92);
        mat.roughness = 0.88;
        mat.metalness = 0.05;
        mat.envMapIntensity = 0.12;
        mat.needsUpdate = true;
      } else if (/Center_Alcove_Trim/.test(name)) {
        // Matte silver-grey frame border matching Image 2
        mat.color.setRGB(0.76, 0.80, 0.86);
        mat.roughness = 0.62;
        mat.metalness = 0.35;
        mat.envMapIntensity = 0.20;
        mat.needsUpdate = true;
      } else if (/Center_Feature_Wall|Walls_Plaster/.test(name)) {
        // Clean matte light architectural plaster matching Image 2
        mat.roughness = 0.95;
        mat.metalness = 0.0;
        mat.envMapIntensity = 0.10;
        mat.needsUpdate = true;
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
        /Halo_Emit|Rings|Portal_LED_Green|Portal_LED_Blue|Downlight|Pendant_Bulb|Reception_Desk_LED|RoomL_LED|RoomR_LED/.test(name) ||
        /Rings|LED_Green|LED_Blue|Wing_Trim_Green|Wing_Trim_Blue|Emissive_ReceptionLED/.test(mname);
      const entry = { mat, base: mat.emissiveIntensity * (isAccentedGlow ? 1.45 : 1.0) };
      if (/Halo_Emit/.test(name) || /Rings/.test(mname)) emissiveTargets.halo.push(entry);
      else if (/Wing_Talent|Wing_Digital/.test(mname)) {
        // Wing graphic surfaces keep fixed emissive readability; portal LEDs & trims highlight on hover
      }
      else if (/Reception_Desk_LED|Branding_Backlight|Receptionist_Badge/.test(name) || /Signage_Backlight|Emissive_ReceptionLED|PinCyan/.test(mname)) emissiveTargets.branding.push(entry);
      else if (/Green|Talent|RoomL_/.test(name) || /Green|Wing_Trim_Green|RoomL_/.test(mname)) emissiveTargets.green.push(entry);
      else if (/Blue|Digital|RoomR_/.test(name) || /Blue|Wing_Trim_Blue|RoomR_/.test(mname)) emissiveTargets.blue.push(entry);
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
  // Left doorway entrance + overhead HTD header sign + Talent & Capability wing silhouette (X <= -1.14)
  addHitBox(studentGroup, "Hit_Student_Doorway", [-5.50, 1.95, 0.32], [2.46, 3.90, 0.85], -splayRad, "left", "/student", "HTD");
  addHitBox(studentGroup, "Hit_Student_Wing_Outer", [-3.35, 1.22, 0.08], [1.55, 2.40, 0.22], 0, "left", "/student", "HTD");
  addHitBox(studentGroup, "Hit_Student_Wing_Inner", [-1.86, 0.82, 0.08], [1.44, 1.60, 0.22], 0, "left", "/student", "HTD");

  const businessGroup = new THREE.Group();
  businessGroup.name = "Portal_Business_InteractionGroup";
  businessGroup.userData.portalSide = "right";
  businessGroup.userData.portalRoute = "/business";
  // Right doorway entrance + overhead Company Profile header sign + Digital & Technology wing silhouette (X >= +1.14)
  addHitBox(businessGroup, "Hit_Business_Doorway", [5.50, 1.95, 0.32], [2.46, 3.90, 0.85], splayRad, "right", "/business", "Company Profile");
  addHitBox(businessGroup, "Hit_Business_Wing_Outer", [3.35, 1.22, 0.08], [1.55, 2.40, 0.22], 0, "right", "/business", "Company Profile");
  addHitBox(businessGroup, "Hit_Business_Wing_Inner", [1.86, 0.82, 0.08], [1.44, 1.60, 0.22], 0, "right", "/business", "Company Profile");

  scene.add(studentGroup, businessGroup);

  // Merge static architectural meshes sharing materials cleanly (excluding emissive & transparent meshes)
  const batchStats = staticBatch(model, { animatedNodes, cellSize: 8 });

  // ---------------------------------------------------------------- Orbit Controls (LOCKED Inside Lobby View)
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.minDistance = 6.4;
  controls.maxDistance = 8.4;
  controls.minPolarAngle = Math.PI * 0.42;
  controls.maxPolarAngle = Math.PI * 0.495;
  controls.minAzimuthAngle = -0.15;
  controls.maxAzimuthAngle = 0.15;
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

  // Compile all GPU shaders & finish prebuffered audio/timings before reveal -> zero speech latency!
  const [, prefetchedScript] = await Promise.all([
    renderer.compileAsync(scene, camera),
    prefetchedJsonPromise,
    prefetchedMp3Promise,
  ]);

  // ---------------------------------------------------------------- Concierge Voice, Lip-Sync & Animation Rig
  const conciergeMesh = model.getObjectByName("SM_Receptionist_Concierge") || null;
  const morphDict = conciergeMesh?.morphTargetDictionary || {};
  const morphInf = conciergeMesh?.morphTargetInfluences || null;

  const mixer = new THREE.AnimationMixer(model);
  const introClip = gltf.animations.find((a) => /Intro/i.test(a.name)) || gltf.animations[0] || null;
  const idleClip = gltf.animations.find((a) => /Idle/i.test(a.name)) || gltf.animations[1] || null;
  const introAction = introClip ? mixer.clipAction(introClip) : null;
  const idleAction = idleClip ? mixer.clipAction(idleClip) : null;
  if (introAction) {
    introAction.setLoop(THREE.LoopOnce, 1);
    introAction.clampWhenFinished = true;
  }
  if (idleAction) {
    idleAction.setLoop(THREE.LoopRepeat, Infinity);
  }

  let voiceScript = (prefetchedScript && Array.isArray(prefetchedScript.words) && prefetchedScript.words.length > 0)
    ? prefetchedScript
    : {
        duration: 15.343,
        words: [
          { text: "Welcome", start: 0.03, end: 0.43 },
          { text: "to", start: 0.44, end: 0.50 },
          { text: "Kaizentrix", start: 0.51, end: 1.17 },
          { text: "Global", start: 1.18, end: 1.57 },
          { text: "Solutions", start: 1.59, end: 2.25 },
          { text: "On", start: 2.62, end: 2.82 },
          { text: "your", start: 2.84, end: 2.94 },
          { text: "left", start: 2.95, end: 3.22 },
          { text: "is", start: 3.30, end: 3.49 },
          { text: "HTD", start: 3.53, end: 4.14 },
          { text: "for", start: 4.16, end: 4.33 },
          { text: "hire", start: 4.34, end: 4.67 },
          { text: "train", start: 4.69, end: 5.03 },
          { text: "deploy", start: 5.06, end: 5.45 },
          { text: "talent", start: 5.46, end: 5.92 },
          { text: "programs", start: 5.94, end: 6.54 },
          { text: "and", start: 6.55, end: 6.63 },
          { text: "internships", start: 6.64, end: 7.28 },
          { text: "On", start: 7.65, end: 7.85 },
          { text: "your", start: 7.86, end: 7.98 },
          { text: "right", start: 7.99, end: 8.23 },
          { text: "is", start: 8.25, end: 8.32 },
          { text: "the", start: 8.33, end: 8.42 },
          { text: "Company", start: 8.44, end: 8.81 },
          { text: "Profile", start: 8.82, end: 9.42 },
          { text: "for", start: 9.43, end: 9.62 },
          { text: "enterprise", start: 9.67, end: 10.17 },
          { text: "software", start: 10.18, end: 10.86 },
          { text: "cloud", start: 11.12, end: 11.70 },
          { text: "and", start: 11.94, end: 12.08 },
          { text: "AI", start: 12.10, end: 12.39 },
          { text: "solutions", start: 12.40, end: 13.09 },
          { text: "Choose", start: 13.46, end: 13.87 },
          { text: "either", start: 13.90, end: 14.13 },
          { text: "portal", start: 14.14, end: 14.44 },
          { text: "to", start: 14.46, end: 14.52 },
          { text: "begin", start: 14.53, end: 14.99 },
        ],
      };

  let voiceMuted = false;
  let audioBlocked = false;
  let audioPlaying = false;
  let isSpeakingIntro = false;
  let introStarted = false;
  let speechClock = 0;
  let switchedToIdle = false;
  let blinkTimer = 1.6;
  let lastVoiceEmitKey = "";

  const morphCur = { jawOpen: 0, mouthFunnel: 0, mouthPucker: 0, mouthSmileLeft: 0, mouthSmileRight: 0, eyeBlinkLeft: 0, eyeBlinkRight: 0 };

  function emitVoiceState(caption, cue) {
    const key = `${isSpeakingIntro}|${voiceMuted}|${audioBlocked}|${cue}|${caption}`;
    if (key === lastVoiceEmitKey) return;
    lastVoiceEmitKey = key;
    onVoiceStateChange({
      speaking: isSpeakingIntro,
      muted: voiceMuted,
      audioBlocked,
      caption,
      activePortalCue: cue,
    });
  }

  function captionAtTime(t) {
    if (t < 2.40) return { caption: "Welcome to Kaizentrix Global Solutions.", cue: null };
    if (t < 7.50) return { caption: "On your left is HTD for hire-train-deploy talent programs and internships.", cue: "left" };
    if (t < 13.30) return { caption: "On your right is the Company Profile for enterprise software, cloud, and AI solutions.", cue: "right" };
    if (t <= voiceScript.duration) return { caption: "Choose either portal to begin.", cue: null };
    return { caption: "", cue: null };
  }

  function tryStartAudio(atTime = 0) {
    if (disposed || !introStarted || voiceMuted || reducedMotion) return;
    try {
      voiceAudio.currentTime = Math.max(0, Math.min(atTime, Math.max(0, voiceScript.duration - 0.15)));
      const p = voiceAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          if (disposed || !introStarted) {
            try { voiceAudio.pause(); } catch {}
            return;
          }
          audioBlocked = false;
          audioPlaying = true;
          const info = captionAtTime(speechClock);
          emitVoiceState(info.caption, info.cue);
        }).catch(() => {
          if (disposed) return;
          audioBlocked = true;
          audioPlaying = false;
          const info = captionAtTime(speechClock);
          emitVoiceState(info.caption, info.cue);
        });
      }
    } catch {
      audioBlocked = true;
      audioPlaying = false;
    }
  }

  function startConciergeIntro() {
    if (disposed) return;
    introStarted = true;
    speechClock = 0;
    isSpeakingIntro = !reducedMotion;
    switchedToIdle = false;
    audioPlaying = false;
    if (idleAction) idleAction.stop();
    if (introAction && !reducedMotion) {
      introAction.enabled = true;
      introAction.reset().setEffectiveWeight(1).play();
    } else if (idleAction) {
      idleAction.enabled = true;
      idleAction.reset().setEffectiveWeight(1).play();
      switchedToIdle = true;
      isSpeakingIntro = false;
    }
    if (!reducedMotion) {
      tryStartAudio(0);
    }
    const info = captionAtTime(0);
    emitVoiceState(isSpeakingIntro ? info.caption : "", info.cue);
  }

  function unlockAudio() {
    if (disposed || !introStarted || !isSpeakingIntro || voiceMuted) return;
    if (audioBlocked || voiceAudio.paused) {
      tryStartAudio(speechClock);
    }
  }

  function toggleMute() {
    voiceMuted = !voiceMuted;
    voiceAudio.muted = voiceMuted;
    if (voiceMuted) {
      voiceAudio.pause();
      audioPlaying = false;
    } else if (isSpeakingIntro) {
      tryStartAudio(speechClock);
    }
    const info = isSpeakingIntro ? captionAtTime(speechClock) : { caption: "", cue: null };
    emitVoiceState(info.caption, info.cue);
    return voiceMuted;
  }

  function updateConciergeSpeech(dt) {
    if (isSpeakingIntro) {
      if (audioPlaying && !voiceAudio.paused && !voiceAudio.ended) {
        speechClock = voiceAudio.currentTime;
      } else {
        speechClock += dt;
      }
      if (speechClock >= voiceScript.duration) {
        isSpeakingIntro = false;
        audioPlaying = false;
        if (!switchedToIdle && idleAction) {
          switchedToIdle = true;
          idleAction.enabled = true;
          idleAction.reset().setEffectiveWeight(1).play();
          if (introAction) introAction.crossFadeTo(idleAction, 0.65, false);
        }
        emitVoiceState("", null);
      } else {
        const info = captionAtTime(speechClock);
        emitVoiceState(info.caption, info.cue);
      }
    }

    // Evaluate smooth lip-sync targets from active word
    let tJaw = 0;
    let tFunnel = 0;
    let tPucker = 0;
    let tSmile = isSpeakingIntro ? 0.24 : 0.30;

    if (isSpeakingIntro) {
      const w = voiceScript.words.find((item) => speechClock >= item.start - 0.03 && speechClock <= item.end + 0.03);
      if (w) {
        const dur = Math.max(0.06, w.end - w.start);
        const u = THREE.MathUtils.clamp((speechClock - w.start) / dur, 0, 1);
        const syllables = Math.max(1, Math.min(4, (w.text.match(/[aeiouy]+/gi) || ["a"]).length));
        const pulse = Math.sin(u * Math.PI) * (0.58 + 0.42 * Math.abs(Math.sin(u * syllables * Math.PI)));
        const lower = w.text.toLowerCase();
        const isRounded = /[ouwq]/.test(lower);
        const isWide = /[ei]/.test(lower);
        tJaw = THREE.MathUtils.clamp(pulse * (isWide ? 0.72 : 0.88), 0, 0.95);
        tFunnel = isRounded ? pulse * 0.65 : pulse * 0.15;
        tPucker = /w|oo|u|ch|sh/.test(lower) ? pulse * 0.55 : 0.0;
        tSmile = isWide ? 0.48 : 0.26;
      }
    }

    // Natural eye blinks (~every 3.5s)
    blinkTimer -= dt;
    let tBlink = 0;
    if (blinkTimer <= 0) {
      const bDur = 0.24;
      const bElapsed = -blinkTimer;
      if (bElapsed < bDur) {
        tBlink = Math.sin((bElapsed / bDur) * Math.PI);
      } else {
        blinkTimer = 3.0 + Math.random() * 1.8;
      }
    }

    const alpha = 1 - Math.exp(-20 * dt);
    morphCur.jawOpen = THREE.MathUtils.lerp(morphCur.jawOpen, tJaw, alpha);
    morphCur.mouthFunnel = THREE.MathUtils.lerp(morphCur.mouthFunnel, tFunnel, alpha);
    morphCur.mouthPucker = THREE.MathUtils.lerp(morphCur.mouthPucker, tPucker, alpha);
    morphCur.mouthSmileLeft = THREE.MathUtils.lerp(morphCur.mouthSmileLeft, tSmile, alpha);
    morphCur.mouthSmileRight = THREE.MathUtils.lerp(morphCur.mouthSmileRight, tSmile, alpha);
    morphCur.eyeBlinkLeft = THREE.MathUtils.lerp(morphCur.eyeBlinkLeft, tBlink, 1 - Math.exp(-28 * dt));
    morphCur.eyeBlinkRight = morphCur.eyeBlinkLeft;

    if (morphInf) {
      for (const [k, v] of Object.entries(morphCur)) {
        const idx = morphDict[k];
        if (idx !== undefined) morphInf[idx] = v;
      }
    }

    if (isSpeakingIntro && introAction && !switchedToIdle) {
      // Lock skeletal presentation clip directly to speechClock so turns stay in sync with audio
      introAction.time = Math.min(speechClock, Math.max(0, introClip.duration - 0.02));
      mixer.update(0);
    } else {
      mixer.update(dt);
    }
  }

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

  // Defer starting timeline + voice until loader overlay finishes dismissing via startIntro()
  function startIntro() {
    if (disposed || introStarted) return;
    seq.timeline.play(0);
    startConciergeIntro();
  }

  // ---------------------------------------------------------------- Portal Hover, Focus & Direct Navigation
  let hoveredPortal = null;
  let navigating = false;
  const baseGreenSpot = greenPortalLight.intensity;
  const baseBlueSpot = bluePortalLight.intensity;
  const baseGreenWash = greenWashLight.intensity;
  const baseBlueWash = blueWashLight.intensity;
  const baseRoomLeft = roomLeftLight.intensity;
  const baseRoomRight = roomRightLight.intensity;
  const baseReceptionLight = receptionLight.intensity;
  const baseHemi = hemiLight.intensity;
  const baseKey = keyLight.intensity;
  const baseFill = ceilingFillLight.intensity;
  const baseWingGlow = 0.08;
  const hoverState = {
    greenMul: 1,
    blueMul: 1,
    wingLeftGlow: baseWingGlow,
    wingRightGlow: baseWingGlow,
    wingLeftShade: 1,
    wingRightShade: 1,
    ambientMul: 1,
    focusX: 0,
  };
  let hoverTween = null;

  function isInteractive() {
    return !navigating && (timelineComplete || seq.timeline.time() >= 1.5);
  }

  function applyPortalLightState() {
    greenPortalLight.intensity = baseGreenSpot * hoverState.greenMul;
    bluePortalLight.intensity = baseBlueSpot * hoverState.blueMul;
    greenWashLight.intensity = baseGreenWash * hoverState.greenMul;
    blueWashLight.intensity = baseBlueWash * hoverState.blueMul;
    roomLeftLight.intensity = baseRoomLeft * hoverState.greenMul;
    roomRightLight.intensity = baseRoomRight * hoverState.blueMul;
    receptionLight.intensity = baseReceptionLight * THREE.MathUtils.lerp(0.65, 1.0, hoverState.ambientMul);
    hemiLight.intensity = baseHemi * hoverState.ambientMul;
    keyLight.intensity = baseKey * hoverState.ambientMul;
    ceilingFillLight.intensity = baseFill * hoverState.ambientMul;
    for (const item of emissiveTargets.green) item.mat.emissiveIntensity = item.base * hoverState.greenMul;
    for (const item of emissiveTargets.blue) item.mat.emissiveIntensity = item.base * hoverState.blueMul;
    if (wingTalentMat) {
      wingTalentMat.emissiveIntensity = hoverState.wingLeftGlow;
      wingTalentMat.color.setRGB(
        hoverState.wingLeftShade,
        hoverState.wingLeftShade,
        hoverState.wingLeftShade
      );
    }
    if (wingDigitalMat) {
      wingDigitalMat.emissiveIntensity = hoverState.wingRightGlow;
      wingDigitalMat.color.setRGB(
        hoverState.wingRightShade,
        hoverState.wingRightShade,
        hoverState.wingRightShade
      );
    }
  }

  function setHoveredPortal(side) {
    if (!isInteractive()) return;
    const next = side === "left" || side === "right" ? side : null;
    if (next === hoveredPortal) return;
    hoveredPortal = next;
    canvas.style.cursor = next ? "pointer" : "grab";
    onPortalHover?.(next);

    hoverTween?.kill();
    // Spotlight hovered portal & black out opposite side cleanly
    const targetGreen = next === "left" ? 1.85 : next === "right" ? 0.04 : 1.0;
    const targetBlue = next === "right" ? 1.85 : next === "left" ? 0.04 : 1.0;
    const targetWingL = next === "left" ? 0.24 : next === "right" ? 0.0 : baseWingGlow;
    const targetWingR = next === "right" ? 0.24 : next === "left" ? 0.0 : baseWingGlow;
    const targetShadeL = next === "right" ? 0.14 : 1.0;
    const targetShadeR = next === "left" ? 0.14 : 1.0;
    const targetAmbient = next ? 0.42 : 1.0;
    const targetX = next === "left" ? -0.45 : next === "right" ? 0.45 : 0.0;

    hoverTween = gsap.to(hoverState, {
      greenMul: targetGreen,
      blueMul: targetBlue,
      wingLeftGlow: targetWingL,
      wingRightGlow: targetWingR,
      wingLeftShade: targetShadeL,
      wingRightShade: targetShadeR,
      ambientMul: targetAmbient,
      focusX: targetX,
      duration: reducedMotion ? 0.01 : 0.32,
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
    isSpeakingIntro = false;
    try { voiceAudio.pause(); } catch {}
    hoveredPortal = side;
    canvas.style.cursor = "wait";
    seq.timeline.pause();
    flyTween?.kill();
    hoverTween?.kill();
    controls.enabled = false;

    const endPos = isLeft ? new THREE.Vector3(-3.45, 1.52, 2.15) : new THREE.Vector3(3.45, 1.52, 2.15);
    const endTgt = isLeft ? new THREE.Vector3(-4.65, 1.48, -3.40) : new THREE.Vector3(4.65, 1.48, -3.40);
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
    unlockAudio();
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
    updateConciergeSpeech(dt);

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
    startIntro,
    replay() {
      flyTween?.kill();
      hoverTween?.kill();
      navigating = false;
      hoveredPortal = null;
      hoverState.greenMul = 1;
      hoverState.blueMul = 1;
      hoverState.wingLeftGlow = baseWingGlow;
      hoverState.wingRightGlow = baseWingGlow;
      hoverState.wingLeftShade = 1;
      hoverState.wingRightShade = 1;
      hoverState.ambientMul = 1;
      hoverState.focusX = 0;
      applyPortalLightState();
      timelineComplete = false;
      controls.enabled = false;
      seq.replay();
      startConciergeIntro();
    },
    toggleMute,
    unlockAudio,
    skip() {
      flyTween?.kill();
      navigating = false;
      isSpeakingIntro = false;
      try { voiceAudio.pause(); } catch {}
      if (idleAction && !switchedToIdle) {
        switchedToIdle = true;
        idleAction.enabled = true;
        idleAction.reset().setEffectiveWeight(1).play();
      }
      emitVoiceState("", null);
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
      disposed = true;
      running = false;
      try {
        voiceAudio.pause();
        voiceAudio.src = "";
        if (voiceBlobUrl) URL.revokeObjectURL(voiceBlobUrl);
      } catch {}
      mixer.stopAllAction();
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
