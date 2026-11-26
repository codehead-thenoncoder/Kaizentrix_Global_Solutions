"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const ORBIT_NODES = [
  { label: "Cloud", color: 0x38bdf8, radius: 2.35, speed: 0.24, phase: 0.2, tilt: 0.28 },
  { label: "Security", color: 0x72c02c, radius: 2.75, speed: -0.19, phase: 1.5, tilt: -0.34 },
  { label: "Data & AI", color: 0x818cf8, radius: 2.55, speed: 0.21, phase: 2.9, tilt: 0.18 },
  { label: "Products", color: 0x0071e3, radius: 3.1, speed: -0.16, phase: 4.1, tilt: 0.42 },
  { label: "People", color: 0x22d3ee, radius: 2.15, speed: 0.27, phase: 5.2, tilt: -0.22 },
];

export function KgsHeroEcosystemCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallViewport = window.matchMedia("(max-width: 767px)");

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setFallbackMode(true);
      return;
    }

    const disposables: { dispose: () => void }[] = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0.25, 9.2);

    const root = new THREE.Group();
    root.position.set(0, -0.45, 0);
    scene.add(root);

    // Subtle atmospheric lighting
    const ambientLight = new THREE.AmbientLight(0xdbeafe, 0.75);
    const keyLight = new THREE.DirectionalLight(0x7dd3fc, 2.2);
    keyLight.position.set(5, 6, 7);
    const rimLight = new THREE.DirectionalLight(0x72c02c, 1.45);
    rimLight.position.set(-6, -3, 4);
    const coreGlowLight = new THREE.PointLight(0x0071e3, 2.6, 10);
    coreGlowLight.position.set(0, 0, 1.5);
    scene.add(ambientLight, keyLight, rimLight, coreGlowLight);

    // Central architectural core (Faceted dark glass + luminous hairline geodesic cage)
    const coreGroup = new THREE.Group();
    root.add(coreGroup);

    const innerGeo = track(new THREE.IcosahedronGeometry(0.92, 1));
    const innerMat = track(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0x091326),
        emissive: new THREE.Color(0x062042),
        emissiveIntensity: 0.65,
        roughness: 0.22,
        metalness: 0.45,
        clearcoat: 0.9,
        clearcoatRoughness: 0.18,
        transparent: true,
        opacity: 0.88,
      })
    );
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    coreGroup.add(innerMesh);

    const cageGeo = track(new THREE.IcosahedronGeometry(1.16, 1));
    const cageWireGeo = track(new THREE.WireframeGeometry(cageGeo));
    const cageMat = track(
      new THREE.LineBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.28,
      })
    );
    const cageLines = new THREE.LineSegments(cageWireGeo, cageMat);
    coreGroup.add(cageLines);

    const outerCageGeo = track(new THREE.IcosahedronGeometry(1.48, 0));
    const outerWireGeo = track(new THREE.WireframeGeometry(outerCageGeo));
    const outerCageMat = track(
      new THREE.LineBasicMaterial({
        color: 0x72c02c,
        transparent: true,
        opacity: 0.16,
      })
    );
    const outerCageLines = new THREE.LineSegments(outerWireGeo, outerCageMat);
    coreGroup.add(outerCageLines);

    // Interconnected orbital rings, nodes & light pulses
    const nodeGroups: {
      pivot: THREE.Group;
      mesh: THREE.Mesh;
      pulse: THREE.Mesh;
      curve: THREE.CatmullRomCurve3;
      cfg: (typeof ORBIT_NODES)[number];
    }[] = [];

    const sphereGeo = track(new THREE.SphereGeometry(0.11, 20, 20));
    const pulseGeo = track(new THREE.SphereGeometry(0.042, 12, 12));

    ORBIT_NODES.forEach((cfg, idx) => {
      const pivot = new THREE.Group();
      pivot.rotation.x = 0.72 + cfg.tilt * 0.65;
      pivot.rotation.z = cfg.tilt;
      root.add(pivot);

      const ringGeo = track(new THREE.TorusGeometry(cfg.radius, 0.008, 12, 128));
      const ringMat = track(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.17 + (idx % 2) * 0.06,
        })
      );
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2;
      pivot.add(ringMesh);

      const nodeMat = track(
        new THREE.MeshStandardMaterial({
          color: cfg.color,
          emissive: new THREE.Color(cfg.color),
          emissiveIntensity: 0.9,
          roughness: 0.25,
          metalness: 0.6,
        })
      );
      const nodeMesh = new THREE.Mesh(sphereGeo, nodeMat);
      pivot.add(nodeMesh);

      const haloGeo = track(new THREE.RingGeometry(0.16, 0.2, 32));
      const haloMat = track(
        new THREE.MeshBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.35,
          side: THREE.DoubleSide,
        })
      );
      const halo = new THREE.Mesh(haloGeo, haloMat);
      halo.rotation.x = Math.PI / 2;
      nodeMesh.add(halo);

      // Curved connector spline toward central core
      const angle = cfg.phase;
      const startPt = new THREE.Vector3(
        Math.cos(angle) * cfg.radius,
        0,
        Math.sin(angle) * cfg.radius
      );
      const midPt = new THREE.Vector3(
        Math.cos(angle + 0.5) * (cfg.radius * 0.52),
        0.38 * (idx % 2 === 0 ? 1 : -1),
        Math.sin(angle + 0.5) * (cfg.radius * 0.52)
      );
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), midPt, startPt]);
      const splinePoints = curve.getPoints(44);
      const splineGeo = track(new THREE.BufferGeometry().setFromPoints(splinePoints));
      const splineMat = track(
        new THREE.LineBasicMaterial({
          color: cfg.color,
          transparent: true,
          opacity: 0.24,
        })
      );
      const splineLine = new THREE.Line(splineGeo, splineMat);
      pivot.add(splineLine);

      const pulseMat = track(
        new THREE.MeshBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.85,
        })
      );
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pivot.add(pulseMesh);

      nodeGroups.push({
        pivot,
        mesh: nodeMesh,
        pulse: pulseMesh,
        curve,
        cfg,
      });
    });

    // Subtle spatial particle depth cloud (restrained, integrated into dark void)
    const count = smallViewport.matches ? 420 : 920;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    let seed = 48271;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const cBlue = new THREE.Color(0x38bdf8);
    const cIndigo = new THREE.Color(0x818cf8);
    const cGreen = new THREE.Color(0x72c02c);

    for (let i = 0; i < count; i++) {
      const arm = i % 3;
      const r = 1.45 + Math.pow(rand(), 0.85) * 4.4;
      const theta = arm * ((Math.PI * 2) / 3) + r * 0.95 + (rand() - 0.5) * 0.9;
      const y = (rand() - 0.5) * (1.8 + r * 0.24);

      positions[i * 3] = Math.cos(theta) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(theta) * r * 0.72;

      const mix = rand();
      const col = mix > 0.78 ? cGreen : mix > 0.42 ? cIndigo : cBlue;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

    const particleMat = track(
      new THREE.PointsMaterial({
        size: smallViewport.matches ? 0.032 : 0.028,
        vertexColors: true,
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    root.add(particles);

    // State & lifecycle controls
    let rafId = 0;
    let inView = true;
    let disposed = false;
    let elapsed = 0;
    let lastTs = 0;
    let targetMx = 0;
    let targetMy = 0;
    let curMx = 0;
    let curMy = 0;

    const resize = () => {
      if (!renderer || disposed) return;
      const rect = host.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 720 ? 10.8 : 9.0;
      camera.updateProjectionMatrix();
      drawFrame(elapsed);
    };

    const drawFrame = (t: number) => {
      if (!renderer || disposed) return;

      coreGroup.rotation.y = t * 0.16;
      coreGroup.rotation.x = Math.sin(t * 0.22) * 0.14;
      cageLines.rotation.z = -t * 0.09;
      outerCageLines.rotation.y = -t * 0.12;
      particles.rotation.y = t * 0.045;

      nodeGroups.forEach((n, idx) => {
        const a = n.cfg.phase + t * n.cfg.speed;
        const px = Math.cos(a) * n.cfg.radius;
        const pz = Math.sin(a) * n.cfg.radius;
        n.mesh.position.set(px, 0, pz);

        const pulseProgress = (t * 0.28 + idx * 0.21) % 1;
        const pt = n.curve.getPoint(pulseProgress);
        n.pulse.position.copy(pt);
        const pulseScale = 0.75 + Math.sin(pulseProgress * Math.PI) * 0.75;
        n.pulse.scale.setScalar(pulseScale);
      });

      curMx += (targetMx - curMx) * 0.04;
      curMy += (targetMy - curMy) * 0.04;
      root.rotation.y = curMx * 0.18;
      root.rotation.x = curMy * 0.11 - 0.06;

      renderer.render(scene, camera);
    };

    const tick = (now: number) => {
      rafId = 0;
      if (disposed || !inView || document.hidden || reduceMotion.matches) return;
      const dt = lastTs ? Math.min((now - lastTs) / 1000, 0.05) : 0.016;
      lastTs = now;
      elapsed += dt;
      drawFrame(elapsed);
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (disposed || !inView || document.hidden || reduceMotion.matches || rafId) return;
      lastTs = 0;
      rafId = window.requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTs = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      targetMx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      targetMy = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    };

    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };

    const onReduceChange = () => {
      if (reduceMotion.matches) {
        stopLoop();
        drawFrame(elapsed);
      } else {
        startLoop();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );

    const ro = new ResizeObserver(resize);
    io.observe(host);
    ro.observe(host);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduceMotion.addEventListener("change", onReduceChange);

    resize();
    if (!reduceMotion.matches) {
      startLoop();
    } else {
      drawFrame(0.8);
    }

    return () => {
      disposed = true;
      stopLoop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduceMotion.removeEventListener("change", onReduceChange);
      disposables.forEach((d) => d.dispose());
      renderer?.dispose();
    };
  }, []);

  return (
    <div ref={hostRef} className="hero-eco" aria-hidden="true">
      <div className="hero-eco__aura hero-eco__aura--blue" />
      <div className="hero-eco__aura hero-eco__aura--green" />
      <div className="hero-eco__grid" />
      {fallbackMode ? (
        <svg className="hero-eco__fallback" viewBox="0 0 1200 720" fill="none">
          <defs>
            <radialGradient id="kgsEcoFallbackGlow" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#0071e3" stopOpacity="0.28" />
              <stop offset="55%" stopColor="#72c02c" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#000000" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="1200" height="720" fill="url(#kgsEcoFallbackGlow)" />
          <ellipse cx="600" cy="400" rx="430" ry="170" stroke="rgba(56,189,248,0.18)" strokeWidth="1" />
          <ellipse cx="600" cy="400" rx="310" ry="118" stroke="rgba(114,192,44,0.18)" strokeWidth="1" strokeDasharray="4 8" />
          <ellipse cx="600" cy="400" rx="190" ry="74" stroke="rgba(129,140,248,0.22)" strokeWidth="1" />
        </svg>
      ) : (
        <canvas ref={canvasRef} className="hero-eco__canvas" />
      )}
    </div>
  );
}
