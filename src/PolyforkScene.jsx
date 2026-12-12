import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { POLYFORK } from "./polyfork.js";

/**
 * Penampil 3D Polyfork: memuat GLB langsung dari CDN Polyfork
 * (https://polyfork.dev/cdn/{id}.glb) — hotlink resmi untuk pemakaian di platform publik.
 * Bila model gagal dimuat (mis. tanpa internet), tampilkan render PNG Polyfork sebagai cadangan.
 */
export default function PolyforkScene({ height = 340 }) {
  const mountRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    let disposed = false;
    let raf = 0;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(1.35, 1.05, 1.95);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.target.set(0, 0.65, 0);
    controls.minDistance = 1.6;
    controls.maxDistance = 7;
    controls.maxPolarAngle = Math.PI * 0.52;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdfe8dd, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 1.6);
    sun.position.set(3, 5, 2);
    scene.add(sun);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(0.85, 40),
      new THREE.MeshStandardMaterial({ color: 0xdff0e4, roughness: 1 })
    );
    ground.rotation.x = -Math.PI / 2;
    scene.add(ground);

    const group = new THREE.Group();
    scene.add(group);

    const loader = new GLTFLoader();
    loader.load(
      POLYFORK.schoolkid.glb,
      (gltf) => {
        if (disposed) return;
        group.add(gltf.scene);
      },
      undefined,
      () => { if (!disposed) setFailed(true); }
    );

    function resize() {
      const w = mount.clientWidth || 320;
      const h = mount.clientHeight || height;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    const clock = new THREE.Clock();
    function tick() {
      raf = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.55;
      group.position.y = Math.sin(t * 1.6) * 0.03;
      controls.update();
      renderer.render(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      renderer.dispose();
      mount.removeChild(renderer.domElement);
    };
  }, [height]);

  if (failed) {
    return (
      <div className="scene-fallback" style={{ height }}>
        <img src={POLYFORK.schoolkid.img} alt="Schoolkid — model 3D Polyfork" />
      </div>
    );
  }
  return <div ref={mountRef} className="scene-canvas" style={{ height }} aria-label="Model 3D Schoolkid dari Polyfork (dapat diputar dengan menyeret)" />;
}
