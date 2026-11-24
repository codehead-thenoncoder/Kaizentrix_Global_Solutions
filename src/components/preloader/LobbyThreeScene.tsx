"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

interface LobbyThreeSceneProps {
  highlightSide: "left" | "right" | "both";
  onSelectSide?: (side: "left" | "right") => void;
  transitionTarget?: string | null;
}

export const LobbyThreeScene: React.FC<LobbyThreeSceneProps> = ({
  highlightSide,
  onSelectSide,
  transitionTarget,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const orangeLightRef = useRef<THREE.PointLight | null>(null);
  const cyanLightRef = useRef<THREE.PointLight | null>(null);
  const ceilingLightRef = useRef<THREE.PointLight | null>(null);
  const leftDoorRef = useRef<THREE.Group | null>(null);
  const rightDoorRef = useRef<THREE.Group | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050a14, 0.035);
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 1.8, 8.5);
    cameraRef.current = camera;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // 3. Lighting Architecture
    // Ambient Light
    const ambient = new THREE.AmbientLight(0x0a1528, 0.8);
    scene.add(ambient);

    // Ceiling Warm Ring PointLight
    const ceilingLight = new THREE.PointLight(0xffb74d, 2.5, 18);
    ceilingLight.position.set(0, 4.5, 2);
    scene.add(ceilingLight);
    ceilingLightRef.current = ceilingLight;

    // Orange Portal Neon Light (Left)
    const orangeLight = new THREE.PointLight(0xf97316, 4.0, 14);
    orangeLight.position.set(-3.2, 2.2, 1);
    scene.add(orangeLight);
    orangeLightRef.current = orangeLight;

    // Cyan Portal Neon Light (Right)
    const cyanLight = new THREE.PointLight(0x00e5ff, 4.0, 14);
    cyanLight.position.set(3.2, 2.2, 1);
    scene.add(cyanLight);
    cyanLightRef.current = cyanLight;

    // 4. Floor: Reflective Glossy Marble Floor
    const floorGeo = new THREE.PlaneGeometry(30, 30);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070d18,
      roughness: 0.15,
      metalness: 0.85,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    scene.add(floor);

    // 5. Ceiling Halo Chandelier (Concentric Torus Rings from reference image!)
    const outerRingGeo = new THREE.TorusGeometry(2.4, 0.05, 16, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xffe082,
      emissive: 0xffb300,
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.9,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, ringMat);
    outerRing.rotation.x = Math.PI / 2;
    outerRing.position.set(0, 4.5, 1.5);
    scene.add(outerRing);

    const innerRingGeo = new THREE.TorusGeometry(1.6, 0.04, 16, 64);
    const innerRing = new THREE.Mesh(innerRingGeo, ringMat);
    innerRing.rotation.x = Math.PI / 2;
    innerRing.position.set(0, 4.3, 1.5);
    scene.add(innerRing);

    // 6. Back Wall: Frosted Architectural Glass Partition with Backlit Grid
    const backWallGeo = new THREE.PlaneGeometry(24, 10);
    const backWallMat = new THREE.MeshStandardMaterial({
      color: 0x091428,
      roughness: 0.3,
      metalness: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const backWall = new THREE.Mesh(backWallGeo, backWallMat);
    backWall.position.set(0, 3.5, -2.5);
    scene.add(backWall);

    // 7. Left Doorway: 3D Amber Neon Door Frame & Portal (Talent & Capability)
    const leftDoorGroup = new THREE.Group();
    leftDoorGroup.position.set(-3.2, 0, 0);

    // Vertical Frame Pillars (Left & Right of door)
    const pillarMatOrange = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xf97316,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    const doorPillarGeo = new THREE.BoxGeometry(0.12, 4.2, 0.12);

    const leftPillarL = new THREE.Mesh(doorPillarGeo, pillarMatOrange);
    leftPillarL.position.set(-1.3, 2.1, 0);
    leftDoorGroup.add(leftPillarL);

    const leftPillarR = new THREE.Mesh(doorPillarGeo, pillarMatOrange);
    leftPillarR.position.set(1.3, 2.1, 0);
    leftDoorGroup.add(leftPillarR);

    // Top Header Arch
    const doorTopGeo = new THREE.BoxGeometry(2.72, 0.12, 0.12);
    const leftTop = new THREE.Mesh(doorTopGeo, pillarMatOrange);
    leftTop.position.set(0, 4.2, 0);
    leftDoorGroup.add(leftTop);

    // Translucent Glass Door Panel with Orange Tint
    const glassDoorGeo = new THREE.PlaneGeometry(2.5, 4.1);
    const orangeGlassMat = new THREE.MeshStandardMaterial({
      color: 0xff7a00,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const leftGlass = new THREE.Mesh(glassDoorGeo, orangeGlassMat);
    leftGlass.position.set(0, 2.1, 0);
    leftDoorGroup.add(leftGlass);

    // Steel Vertical Handle
    const handleGeo = new THREE.CylinderGeometry(0.025, 0.025, 1.2, 16);
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.1 });
    const leftHandle = new THREE.Mesh(handleGeo, steelMat);
    leftHandle.position.set(0.9, 1.8, 0.08);
    leftDoorGroup.add(leftHandle);

    scene.add(leftDoorGroup);
    leftDoorRef.current = leftDoorGroup;

    // 8. Right Doorway: 3D Electric Cyan Neon Door Frame & Portal (Digital & Technology)
    const rightDoorGroup = new THREE.Group();
    rightDoorGroup.position.set(3.2, 0, 0);

    const pillarMatCyan = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });

    const rightPillarL = new THREE.Mesh(doorPillarGeo, pillarMatCyan);
    rightPillarL.position.set(-1.3, 2.1, 0);
    rightDoorGroup.add(rightPillarL);

    const rightPillarR = new THREE.Mesh(doorPillarGeo, pillarMatCyan);
    rightPillarR.position.set(1.3, 2.1, 0);
    rightDoorGroup.add(rightPillarR);

    const rightTop = new THREE.Mesh(doorTopGeo, pillarMatCyan);
    rightTop.position.set(0, 4.2, 0);
    rightDoorGroup.add(rightTop);

    // Translucent Glass Door Panel with Cyan Tint
    const cyanGlassMat = new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
    });
    const rightGlass = new THREE.Mesh(glassDoorGeo, cyanGlassMat);
    rightGlass.position.set(0, 2.1, 0);
    rightDoorGroup.add(rightGlass);

    const rightHandle = new THREE.Mesh(handleGeo, steelMat);
    rightHandle.position.set(-0.9, 1.8, 0.08);
    rightDoorGroup.add(rightHandle);

    scene.add(rightDoorGroup);
    rightDoorRef.current = rightDoorGroup;

    // 9. Floating Ambient Dust Particles in the Neon Beams
    const particleCount = 200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 16;
      positions[i + 1] = Math.random() * 5;
      positions[i + 2] = (Math.random() - 0.5) * 8;
    }
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x90caf9,
      size: 0.04,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 10. GSAP Cinematic Entrance Sequence
    gsap.fromTo(
      camera.position,
      { y: 3.5, z: 12 },
      { y: 1.8, z: 8.5, duration: 2.2, ease: "power3.out" }
    );
    gsap.fromTo(
      [orangeLight, cyanLight],
      { intensity: 0 },
      { intensity: 4.0, duration: 2.0, stagger: 0.3, ease: "power2.inOut" }
    );

    // 11. Mouse Movement Parallax Interactive Listener
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!containerRef.current || !renderer || !camera) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // 12. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth camera parallax
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = mouse.x * 0.7;
      camera.position.y = 1.8 - mouse.y * 0.3;
      camera.lookAt(0, 2.0, 0);

      // Rotate ceiling rings gently
      outerRing.rotation.z = elapsedTime * 0.05;
      innerRing.rotation.z = -elapsedTime * 0.08;

      // Subtle float for particles
      const posArr = particleGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        posArr[i] += Math.sin(elapsedTime + i) * 0.002;
      }
      particleGeo.attributes.position.needsUpdate = true;

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer.domElement && containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  // React to highlightSide changes via GSAP
  useEffect(() => {
    if (!orangeLightRef.current || !cyanLightRef.current || !cameraRef.current) return;

    if (highlightSide === "left") {
      gsap.to(orangeLightRef.current, { intensity: 7.0, duration: 0.5 });
      gsap.to(cyanLightRef.current, { intensity: 1.5, duration: 0.5 });
      gsap.to(cameraRef.current.position, { x: -1.2, z: 7.6, duration: 1.0, ease: "power2.out" });
    } else if (highlightSide === "right") {
      gsap.to(cyanLightRef.current, { intensity: 7.0, duration: 0.5 });
      gsap.to(orangeLightRef.current, { intensity: 1.5, duration: 0.5 });
      gsap.to(cameraRef.current.position, { x: 1.2, z: 7.6, duration: 1.0, ease: "power2.out" });
    } else {
      gsap.to(orangeLightRef.current, { intensity: 4.0, duration: 0.6 });
      gsap.to(cyanLightRef.current, { intensity: 4.0, duration: 0.6 });
      gsap.to(cameraRef.current.position, { x: 0, z: 8.5, duration: 1.0, ease: "power2.out" });
    }
  }, [highlightSide]);

  // Warp Drive Zoom Transition when a portal is selected!
  useEffect(() => {
    if (!transitionTarget || !cameraRef.current) return;

    if (transitionTarget.includes("Student")) {
      gsap.to(cameraRef.current.position, {
        x: -3.2,
        y: 2.1,
        z: -0.5,
        duration: 1.1,
        ease: "power3.in",
      });
    } else {
      gsap.to(cameraRef.current.position, {
        x: 3.2,
        y: 2.1,
        z: -0.5,
        duration: 1.1,
        ease: "power3.in",
      });
    }
  }, [transitionTarget]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 w-full h-full overflow-hidden pointer-events-none"
    />
  );
};
