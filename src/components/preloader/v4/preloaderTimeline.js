/**
 * @file 3D Reception GSAP Timeline & Choreography
 * @module src/components/preloader/v4/preloaderTimeline
 * @description Syncs concierge walk, left/right portal gestures, audio captions, and glow beats.
 */

// GSAP preloader choreography synced with the speaking concierge introduction:
// 1. Entry lift & full architectural lighting ignition (0.0s - 2.3s) while greeting
// 2. Smooth push-in to symmetrical lobby framing so concierge & both door labels stay visible
// 3. Left Student Portal (#92C447) spotlight accent (~2.8s - 8.3s) while concierge looks left
// 4. Right Business Portal (#4EA1FF) spotlight accent (~8.5s - 14.0s) while concierge looks right
// 5. Symmetrical settled state (~14.2s - 16.2s) ready for interactive portal choice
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
    hemiLight.intensity = reducedMotion ? targets.hemi : 0.22;
    keyLight.intensity = reducedMotion ? targets.key : 0.28;
    if (ceilingFillLight) ceilingFillLight.intensity = reducedMotion ? targets.ceilingFill : 1.4;
    if (greenWashLight) greenWashLight.intensity = reducedMotion ? targets.greenWash : 0.0;
    if (blueWashLight) blueWashLight.intensity = reducedMotion ? targets.blueWash : 0.0;
    greenPortalLight.intensity = reducedMotion ? targets.greenPortal : 0.0;
    bluePortalLight.intensity = reducedMotion ? targets.bluePortal : 0.0;
    scene.environmentIntensity = reducedMotion ? targets.env : 0.30;
    bloomPass.strength = reducedMotion ? targets.bloom : 0.08;

    for (const grp of Object.values(emissiveTargets)) {
      for (const item of grp) {
        item.mat.emissiveIntensity = reducedMotion ? item.base : item.base * 0.05;
      }
    }

    if (reducedMotion) {
      camera.position.copy(heroPose.pos);
      controls.target.copy(heroPose.target);
    } else {
      camera.position.set(0.0, 1.38, 8.65);
      controls.target.set(0.0, 1.84, 0.10);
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

  const glowDrivers = { halo: 0.05, green: 0.05, blue: 0.05, downlights: 0.05, office: 0.08, branding: 0.05 };

  // Stage 0 (0.00 - 0.30s): Instant curtain lift + ambient reveal for zero-lag greeting
  tl.to(finishPass.uniforms.uFade, { value: 0, duration: 0.30, ease: "power2.out" }, 0.0)
    .to(hemiLight, { intensity: targets.hemi, duration: 0.85 }, 0.0)
    .to(keyLight, { intensity: targets.key, duration: 0.85 }, 0.0)
    .to(ceilingFillLight || {}, { intensity: targets.ceilingFill, duration: 0.85 }, 0.0)
    .to(scene, { environmentIntensity: targets.env, duration: 0.85 }, 0.0);

  // Stage 1 (0.05 - 1.25s): Halos, downlights, branding & both portals awaken cleanly
  tl.to(glowDrivers, {
    halo: 1.0,
    downlights: 1.0,
    branding: 1.0,
    office: 1.0,
    green: 0.9,
    blue: 0.9,
    duration: 1.0,
    ease: "power2.out",
    onUpdate() {
      setGroupGlow("halo", glowDrivers.halo);
      setGroupGlow("downlights", glowDrivers.downlights);
      setGroupGlow("branding", glowDrivers.branding);
      setGroupGlow("office", glowDrivers.office);
      setGroupGlow("green", glowDrivers.green);
      setGroupGlow("blue", glowDrivers.blue);
    },
  }, 0.05)
    .to(bloomPass, { strength: targets.bloom, duration: 0.90 }, 0.1)
    .to(greenPortalLight, { intensity: targets.greenPortal, duration: 0.90 }, 0.15)
    .to(bluePortalLight, { intensity: targets.bluePortal, duration: 0.90 }, 0.15)
    .to(greenWashLight || {}, { intensity: targets.greenWash, duration: 0.90 }, 0.15)
    .to(blueWashLight || {}, { intensity: targets.blueWash, duration: 0.90 }, 0.15);

  // Smooth push-in to full symmetrical hero view (0.0 - 1.65s)
  tl.to(state, {
    camX: heroPose.pos.x, camY: heroPose.pos.y, camZ: heroPose.pos.z,
    tgtX: heroPose.target.x, tgtY: heroPose.target.y, tgtZ: heroPose.target.z,
    duration: 1.65,
    ease: "power3.out",
    onUpdate: applyCam,
  }, 0.0);

  // Portal highlight sync: HTD accent (~2.5s - 7.45s) -> Company Profile accent (~7.7s - 13.2s)
  tl.to(glowDrivers, {
    green: 1.45,
    blue: 0.65,
    duration: 0.45,
    onUpdate() {
      setGroupGlow("green", glowDrivers.green);
      setGroupGlow("blue", glowDrivers.blue);
    },
  }, 2.50)
    .to(greenPortalLight, { intensity: targets.greenPortal * 1.45, duration: 0.45 }, 2.50)
    .to(bluePortalLight, { intensity: targets.bluePortal * 0.55, duration: 0.45 }, 2.50)
    .to(glowDrivers, {
      green: 0.65,
      blue: 1.45,
      duration: 0.50,
      onUpdate() {
        setGroupGlow("green", glowDrivers.green);
        setGroupGlow("blue", glowDrivers.blue);
      },
    }, 7.70)
    .to(greenPortalLight, { intensity: targets.greenPortal * 0.55, duration: 0.50 }, 7.70)
    .to(bluePortalLight, { intensity: targets.bluePortal * 1.45, duration: 0.50 }, 7.70)
    .to(glowDrivers, {
      green: 1.0,
      blue: 1.0,
      duration: 0.55,
      onUpdate() {
        setGroupGlow("green", glowDrivers.green);
        setGroupGlow("blue", glowDrivers.blue);
      },
    }, 13.30)
    .to(greenPortalLight, { intensity: targets.greenPortal, duration: 0.55 }, 13.30)
    .to(bluePortalLight, { intensity: targets.bluePortal, duration: 0.55 }, 13.30);

  return {
    timeline: tl,
    replay() {
      exitTween?.kill();
      state.camX = 0.0; state.camY = 1.38; state.camZ = 8.65;
      state.tgtX = 0.0; state.tgtY = 1.84; state.tgtZ = 0.10;
      glowDrivers.halo = 0.05; glowDrivers.green = 0.05; glowDrivers.blue = 0.05;
      glowDrivers.downlights = 0.05; glowDrivers.office = 0.08; glowDrivers.branding = 0.05;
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
