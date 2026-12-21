import { useRef, useEffect, useState, Suspense, useCallback } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";

/* ================================================================
   Kick physics — damped harmonic oscillator for elastic punch
   ================================================================ */

type KickState = {
  active: boolean;
  time: number;
  amplitude: number;
};

function useKickPhysics() {
  const kickRef = useRef<KickState>({ active: false, time: 0, amplitude: 0 });

  const triggerKick = useCallback(() => {
    kickRef.current = { active: true, time: 0, amplitude: 1 };
  }, []);

  return { kickRef, triggerKick };
}

function computeKickOffset(state: KickState, delta: number): {
  rotZ: number;
  rotX: number;
  posX: number;
} {
  if (!state.active) return { rotZ: 0, rotX: 0, posX: 0 };

  state.time += delta;
  const t = state.time;

  // Damped oscillator parameters tuned for a heavy bag punch
  const damping = 3.5;    // decay speed
  const freq = 18;        // oscillation frequency — snappy
  const envelope = state.amplitude * Math.exp(-damping * t);

  // Main swing — side to side (rotation Z)
  const rotZ = envelope * Math.sin(freq * t) * 0.45;
  // Forward tilt (rotation X) — slightly delayed phase
  const rotX = envelope * Math.sin(freq * t * 0.8 + 0.5) * 0.18;
  // Horizontal recoil (position X) — smaller, quicker
  const posX = envelope * Math.sin(freq * t * 1.2) * 0.12;

  // Auto-deactivate once envelope is tiny
  if (envelope < 0.001) {
    state.active = false;
  }

  return { rotZ, rotX, posX };
}

/* ================================================================
   GLB Boxing Bag — exact asset from GitHub link
   ================================================================ */

const GLB_URL =
  "https://raw.githubusercontent.com/Ictraeh/ai_assets_lib/main/uploads_files_3744329_Boxing_Bag_01.glb";

function BoxingBagModel({
  targetRotation,
  kickRef,
}: {
  targetRotation: number;
  kickRef: React.RefObject<KickState | null>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { scene } = useGLTF(GLB_URL, true);
  const clonedScene = useRef(scene.clone()).current;

  // Center, scale, tint
  useEffect(() => {
    if (!clonedScene) return;
    const box = new THREE.Box3().setFromObject(clonedScene);
    const size = new THREE.Vector3();
    box.getSize(size);
    const maxDim = Math.max(size.x, size.y, size.z);
    const scaleFactor = 3.2 / maxDim;
    clonedScene.scale.setScalar(scaleFactor);
    const center = new THREE.Vector3();
    box.getCenter(center);
    clonedScene.position.x = -center.x * scaleFactor;
    clonedScene.position.y = -center.y * scaleFactor;
    clonedScene.position.z = -center.z * scaleFactor;

    clonedScene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const mat = mesh.material as THREE.MeshStandardMaterial;
          if (mat.color) {
            mat.color.lerp(new THREE.Color("#ff8a3f"), 0.12);
          }
          mat.metalness = Math.min(mat.metalness + 0.05, 1);
          mat.roughness = Math.max(mat.roughness - 0.05, 0);
        }
      }
    });
  }, [clonedScene]);

  // Frame loop: scroll rotation + idle sway + kick physics
  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const g = groupRef.current;

    // Scroll-driven Y rotation (slow lerp)
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, targetRotation, 0.08);

    // Gentle idle pendulum
    const idleZ = Math.sin(Date.now() * 0.001) * 0.015;

    // Kick physics
    const kick = computeKickOffset(kickRef.current!, Math.min(delta, 0.05));

    g.rotation.z = idleZ + kick.rotZ;
    g.rotation.x = kick.rotX;
    g.position.x = kick.posX;
  });

  return (
    <group ref={groupRef}>
      <primitive object={clonedScene} />
    </group>
  );
}

/* ================================================================
   Lighting
   ================================================================ */

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.8} color="#ffffff" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#ff954d" castShadow />
      <directionalLight position={[-4, 3, -3]} intensity={0.8} color="#e8ddd0" />
      <pointLight position={[0, 3, 4]} intensity={1.5} color="#ff7a2f" />
      <pointLight position={[2, -2, 3]} intensity={0.6} color="#ffffff" />
      <spotLight position={[0, 8, 2]} angle={0.5} penumbra={1} intensity={1.5} color="#ffffff" />
      {/* 革の表面への映り込み。外部の画像を使わず、その場で作る(読み込み失敗でサンドバッグが消えないように) */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={["#3a3634"]} />
        <Lightformer form="rect" intensity={4} position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 6, 1]} />
        <Lightformer form="rect" intensity={3} position={[-5, 1, 3]} rotation-y={Math.PI / 2} scale={[6, 8, 1]} />
        <Lightformer form="rect" intensity={2.5} color="#ffb48a" position={[5, 1, 3]} rotation-y={-Math.PI / 2} scale={[4, 8, 1]} />
        <Lightformer form="rect" intensity={1.5} position={[0, 0, 6]} rotation-y={Math.PI} scale={[8, 6, 1]} />
      </Environment>
    </>
  );
}

/* ================================================================
   Fallback loader
   ================================================================ */

function LoaderFallback() {
  const meshRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 1.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });
  return (
    <mesh ref={meshRef}>
      <cylinderGeometry args={[0.6, 1.0, 0.6]} />
      <meshStandardMaterial color="#ff7a2f" wireframe emissive="#ff7a2f" emissiveIntensity={0.4} />
    </mesh>
  );
}

/* ================================================================
   Bag wrapper with kick ref passthrough
   ================================================================ */

function BagWithKick({
  targetRotation,
  kickRef,
}: {
  targetRotation: number;
  kickRef: React.RefObject<KickState | null>;
}) {
  return (
    <Suspense fallback={<LoaderFallback />}>
      <SceneLighting />
      <BoxingBagModel targetRotation={targetRotation} kickRef={kickRef} />
    </Suspense>
  );
}

/* ================================================================
   Main export — clickable wrapper
   ================================================================ */

export default function BoxingBag3D({ className }: { className: string }) {
  const [targetRotation, setTargetRotation] = useState(0);
  const { kickRef, triggerKick } = useKickPhysics();

  // Scroll rotation
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollTop = window.scrollY;
          const docHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const scrollPercent = docHeight > 0 ? scrollTop / docHeight : 0;
          setTargetRotation(scrollPercent * Math.PI * 14);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Click / tap handler
  const handleKick = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      e.preventDefault();
      e.stopPropagation();
      triggerKick();
    },
    [triggerKick]
  );

  return (
    <div
      className={`relative cursor-pointer select-none ${className}`}
      onClick={handleKick}
      onTouchStart={handleKick}
      title="タップでサンドバッグを打つ"
    >
      {/* Orange glow halo */}
      <div className="absolute inset-0 rounded-full bg-spray/8 blur-3xl scale-90 pointer-events-none" />

      <Canvas
        resize={{ offsetSize: true }}
        camera={{ position: [0, 0, 3.8], fov: 50 }}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.4,
        }}
        style={{ background: "transparent" }}
      >
        <BagWithKick targetRotation={targetRotation} kickRef={kickRef} />
      </Canvas>

      {/* Subtle tap hint */}
      <div className="absolute bottom-0 md:bottom-4 left-1/2 -translate-x-1/2 font-mono text-xs md:text-[10px] tracking-widest text-bone md:text-spray/40 pointer-events-none animate-pulse">
        タップでパンチ
      </div>
    </div>
  );
}