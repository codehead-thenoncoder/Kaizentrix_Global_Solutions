// GSAP preloader choreography:
// 1. Soft dark architectural standby & fade-in from black
// 2. Halo chandelier & downlights ignition + initial velvet push-in
// 3. Left KGS Green (#92C447) Talent portal & wing ignition
// 4. Right Blue Digital portal & wing + interior office daylight awakening
// 5. Cinematic reveal finishing smoothly on the central KGS branding plaque
import gsap from "gsap";

export function createPreloaderTimeline({
  camera,
  controls,
  finishPass,
  bloomPass,
  lights,
  emissiveTargets,
  heroPose,
  reducedMotion = false,
  onProgressUpdate,
  onComplete,
}) {
  const {
    hemiLight,
    keyLight,
    ceilingFillLight,
    greenWashLight,
    blueWashLight,
    greenPortalLight,
    bluePortalLight,
    scene,
  } = lights;

  // Snapshot calibrated settled targets before dialing down to preloader standby
  const targets = {
    hemi: hemiLight.intensity,
    key: keyLight.intensity,
    ceilingFill: ceilingFillLight?.intensity ?? 0,
    greenWash: greenWashLight?.intensity ?? 0,
    blueWash: blueWashLight?.intensity ?? 0,
    greenPortal: greenPortalLight.intensity,
    bluePortal: bluePortalLight.intensity,
    env: scene.environmentIntensity,
    bloom: bloomPass.strength,
  };

  const resetStandby = () => {
    finishPass.uniforms.uFade.value = reducedMotion ? 0 : 1;
    hemiLight.intensity = reducedMotion ? targets.hemi : 0.14;
    keyLight.intensity = reducedMotion ? targets.key : 0.18;
    if (ceilingFillLight) ceilingFillLight.intensity = reducedMotion ? targets.ceilingFill : 1.0;
    if (greenWashLight) greenWashLight.intensity = reducedMotion ? targets.greenWash : 0.0;
    if (blueWashLight) blueWashLight.intensity = reducedMotion ? targets.blueWash : 0.0;
    greenPortalLight.intensity = reducedMotion ? targets.greenPortal : 0.0;
    bluePortalLight.intensity = reducedMotion ? targets.bluePortal : 0.0;
    scene.environmentIntensity = reducedMotion ? targets.env : 0.24;
    bloomPass.strength = reducedMotion ? targets.bloom : 0.08;

    for (const grp of Object.values(emissiveTargets)) {
      for (const item of grp) {
        item.mat.emissiveIntensity = reducedMotion ? item.base : item.base * 0.02;
      }
    }

    if (reducedMotion) {
      camera.position.copy(heroPose.pos);
      controls.target.copy(heroPose.target);
    } else {
      camera.position.set(0.0, 1.34, 8.95);
      controls.target.set(0.0, 1.88, 0.20);
    }
    controls.update();
  };

  resetStandby();

  const state = {
    camX: camera.position.x,
    camY: camera.position.y,
    camZ: camera.position.z,
    tgtX: controls.target.x,
    tgtY: controls.target.y,
    tgtZ: controls.target.z,
  };

  const applyCam = () => {
    camera.position.set(state.camX, state.camY, state.camZ);
    controls.target.set(state.tgtX, state.tgtY, state.tgtZ);
    controls.update();
  };

  const setGroupGlow = (groupKey, factor) => {
    const grp = emissiveTargets[groupKey] || [];
    for (const item of grp) item.mat.emissiveIntensity = item.base * factor;
  };

  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "power2.inOut" },
    onUpdate() {
      onProgressUpdate?.(tl.progress());
    },
    onComplete() {
      onProgressUpdate?.(1);
      onComplete?.();
    },
  });

  let exitTween = null;

  const runExit = (onDone) => {
    tl.pause();
    exitTween?.kill();
    if (reducedMotion) {
      finishPass.uniforms.uFade.value = 1;
      onDone?.();
      return;
    }
    const ex = {
      camZ: camera.position.z,
      camY: camera.position.y,
      tgtY: controls.target.y,
    };
    exitTween = gsap.timeline({ onComplete: () => onDone?.() });
    exitTween
      .to(ex, {
        camZ: Math.max(1.85, camera.position.z - 1.35),
        camY: 2.28,
        tgtY: 2.32,
        duration: 0.72,
        ease: "power2.in",
        onUpdate() {
          camera.position.z = ex.camZ;
          camera.position.y = ex.camY;
          controls.target.y = ex.tgtY;
          controls.update();
        },
      }, 0)
      .to(finishPass.uniforms.uFade, {
        value: 1,
        duration: 0.62,
        ease: "power2.inOut",
      }, 0.14);
  };

  if (reducedMotion) {
    tl.to(finishPass.uniforms.uFade, { value: 0, duration: 0.45 }, 0);
    return {
      timeline: tl,
      replay() { exitTween?.kill(); resetStandby(); tl.restart(); },
      skip() { exitTween?.kill(); tl.progress(1); },
      seek(p) { exitTween?.kill(); tl.pause(); tl.progress(Math.max(0, Math.min(1, p))); },
      exit: runExit,
      dispose() { exitTween?.kill(); tl.kill(); },
    };
  }

  const glowDrivers = { halo: 0.02, green: 0.02, blue: 0.02, downlights: 0.02, office: 0.05, branding: 0.02 };

  // Stage 0 (0.00 - 0.60s): Entry curtain lift & quiet architectural silhouette
  tl.to(finishPass.uniforms.uFade, { value: 0, duration: 0.60, ease: "power2.out" }, 0.0)
    .to(hemiLight, { intensity: 0.28, duration: 0.75 }, 0.0)
    .to(scene, { environmentIntensity: 0.42, duration: 0.75 }, 0.0);

  // Stage 1 (0.25 - 1.30s): Suspended concentric halos & downlights awaken
  tl.to(glowDrivers, {
    halo: 1.0,
    downlights: 1.0,
    duration: 0.90,
    ease: "power3.out",
    onUpdate() {
      setGroupGlow("halo", glowDrivers.halo);
      setGroupGlow("downlights", glowDrivers.downlights);
    },
  }, 0.25)
    .to(bloomPass, { strength: targets.bloom, duration: 1.15 }, 0.35);

  // Stage 2 (0.75 - 1.85s): Left KGS Green (#92C447) Student Portal & Talent wing glow
  tl.to(glowDrivers, {
    green: 1.0,
    duration: 0.85,
    ease: "power2.out",
    onUpdate() { setGroupGlow("green", glowDrivers.green); },
  }, 0.75)
    .to(greenPortalLight, { intensity: targets.greenPortal, duration: 0.85 }, 0.75)
    .to(greenWashLight || {}, { intensity: targets.greenWash, duration: 0.85 }, 0.75);

  // Stage 3 (1.20 - 2.35s): Right Blue Business Portal & Digital wing + office daylight ignite
  tl.to(glowDrivers, {
    blue: 1.0,
    office: 1.0,
    branding: 1.0,
    duration: 0.95,
    ease: "power2.out",
    onUpdate() {
      setGroupGlow("blue", glowDrivers.blue);
      setGroupGlow("office", glowDrivers.office);
      setGroupGlow("branding", glowDrivers.branding);
    },
  }, 1.20)
    .to(bluePortalLight, { intensity: targets.bluePortal, duration: 0.95 }, 1.20)
    .to(blueWashLight || {}, { intensity: targets.blueWash, duration: 0.95 }, 1.20)
    .to(ceilingFillLight || {}, { intensity: targets.ceilingFill, duration: 1.05 }, 1.15)
    .to(hemiLight, { intensity: targets.hemi, duration: 1.1 }, 1.25)
    .to(keyLight, { intensity: targets.key, duration: 1.1 }, 1.25)
    .to(scene, { environmentIntensity: targets.env, duration: 1.1 }, 1.25);

  // Stage 4 (0.15 - 4.40s): Introduce full symmetrical reception -> left/right sweep -> finish framing central KGS branding + both portals
  tl.to(state, {
    camX: -0.62, camY: 1.54, camZ: 6.75,
    tgtX: -0.14, tgtY: 1.94, tgtZ: 0.0,
    duration: 1.55,
    ease: "sine.inOut",
    onUpdate: applyCam,
  }, 0.15)
    .to(state, {
      camX: 0.52, camY: 1.66, camZ: 6.05,
      tgtX: 0.08, tgtY: 2.02, tgtZ: -0.02,
      duration: 1.30,
      ease: "sine.inOut",
      onUpdate: applyCam,
    }, 1.70)
    .to(state, {
      camX: heroPose.pos.x, camY: heroPose.pos.y, camZ: heroPose.pos.z,
      tgtX: heroPose.target.x, tgtY: heroPose.target.y, tgtZ: heroPose.target.z,
      duration: 1.40,
      ease: "power3.out",
      onUpdate: applyCam,
    }, 3.00);

  return {
    timeline: tl,
    replay() {
      exitTween?.kill();
      state.camX = 0.0; state.camY = 1.34; state.camZ = 8.95;
      state.tgtX = 0.0; state.tgtY = 1.88; state.tgtZ = 0.20;
      glowDrivers.halo = 0.02; glowDrivers.green = 0.02; glowDrivers.blue = 0.02;
      glowDrivers.downlights = 0.02; glowDrivers.office = 0.05; glowDrivers.branding = 0.02;
      resetStandby();
      tl.restart();
    },
    skip() {
      exitTween?.kill();
      tl.progress(1);
    },
    seek(p) {
      exitTween?.kill();
      tl.pause();
      tl.progress(Math.max(0, Math.min(1, p)));
    },
    exit: runExit,
    dispose() {
      exitTween?.kill();
      tl.kill();
    },
  };
}
