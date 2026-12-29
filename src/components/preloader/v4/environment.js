/**
 * @file 3D Preloader Procedural Atrium Lighting
 * @module src/components/preloader/v4/environment
 * @description Procedural architectural PMREM environment reflections for the reception lobby.
 */

// Procedural architectural reception PMREM environment (warm-neutral top halo + KGS green #92C447 left + royal blue right)
import * as THREE from "three";

export function buildArchitecturalEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x090e17);

  // Bright welcoming atrium ceiling bounce for photographic corporate daylight
  const ceilingGeo = new THREE.PlaneGeometry(14, 10);
  const ceilingMat = new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  const ceiling = new THREE.Mesh(ceilingGeo, ceilingMat);
  ceiling.position.set(0, 6, 0);
  ceiling.rotation.x = Math.PI * 0.5;
  envScene.add(ceiling);

  // Neutral-champagne halo ring reflector proxy overhead
  const ringGeo = new THREE.RingGeometry(1.5, 2.2, 48);
  const ringMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.35, 2.2), side: THREE.DoubleSide });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.position.set(0, 5.4, 0.5);
  ring.rotation.x = Math.PI * 0.5;
  envScene.add(ring);

  // Left KGS logo green (#92C447 -> linear 0.287, 0.552, 0.063) bounce panel
  const sideGeo = new THREE.PlaneGeometry(8, 5);
  const greenMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.287 * 4.5, 0.552 * 4.5, 0.063 * 4.5), side: THREE.DoubleSide });
  const leftPanel = new THREE.Mesh(sideGeo, greenMat);
  leftPanel.position.set(-7, 2.2, 0);
  leftPanel.rotation.y = Math.PI * 0.5;
  envScene.add(leftPanel);

  // Right royal-blue bounce panel (Digital zone lateral specular sheen)
  const blueMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.08, 1.1, 3.4), side: THREE.DoubleSide });
  const rightPanel = new THREE.Mesh(sideGeo, blueMat);
  rightPanel.position.set(7, 2.2, 0);
  rightPanel.rotation.y = -Math.PI * 0.5;
  envScene.add(rightPanel);

  // Crisp daylight office backdrop at -Z and neutral lobby fill at +Z
  const backGeo = new THREE.PlaneGeometry(16, 6);
  const skyMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 1.15, 1.42), side: THREE.DoubleSide });
  const backPanel = new THREE.Mesh(backGeo, skyMat);
  backPanel.position.set(0, 2.5, -8);
  envScene.add(backPanel);

  const frontMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.24, 0.28, 0.36), side: THREE.DoubleSide });
  const frontPanel = new THREE.Mesh(backGeo, frontMat);
  frontPanel.position.set(0, 2.0, 9);
  envScene.add(frontPanel);

  const floorMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.20, 0.24), side: THREE.DoubleSide });
  const floorPanel = new THREE.Mesh(ceilingGeo, floorMat);
  floorPanel.position.set(0, -1, 0);
  floorPanel.rotation.x = -Math.PI * 0.5;
  envScene.add(floorPanel);

  const rt = pmrem.fromScene(envScene, 0.035);
  envScene.traverse((o) => {
    o.geometry?.dispose();
    o.material?.dispose();
  });
  pmrem.dispose();

  return {
    environment: rt.texture,
    background: new THREE.Color(0x090d16),
    dispose() {
      rt.dispose();
    },
  };
}
