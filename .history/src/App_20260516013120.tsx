import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import {
  EffectComposer,
  Bloom,
} from "@react-three/postprocessing";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

function Core() {
  const coreRef = useRef<any>();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    const pulse =
      1 + Math.sin(t * 2) * 0.04;

    coreRef.current.scale.set(
      pulse,
      pulse,
      pulse
    );
  });

  return (
    <mesh ref={coreRef}>
      <sphereGeometry args={[1, 64, 64]} />

      <meshPhysicalMaterial
        color="#FFB347"
        emissive="#FF8C00"
        emissiveIntensity={8}
        roughness={0.45}
        metalness={0.05}
        clearcoat={1}
      />
    </mesh>
  );
}

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: `
          radial-gradient(
            circle at center,
            rgba(20,40,80,0.03) 0%,
            #020817 45%,
            #01040B 100%
          )
        `,
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        {/* Ambient Darkness */}
        <ambientLight intensity={0.08} />

        {/* Blue Holographic Environment */}
        <pointLight
          position={[0, 0, 5]}
          intensity={4}
          color="#1E40AF"
        />

        {/* Warm Reactor Core Light */}
        <pointLight
          position={[0, 0, 0]}
          intensity={2.5}
          color="#FFB347"
        />

        {/* ========================= */}
        {/* GOLD PLASMA AURA */}
        {/* ========================= */}

        <mesh>
          <sphereGeometry args={[1.35, 64, 64]} />

          <meshBasicMaterial
            color="#FF9D00"
            transparent
            opacity={0.08}
          />
        </mesh>

        {/* ========================= */}
        {/* MAIN CORE */}
        {/* ========================= */}

        <mesh>
          <sphereGeometry args={[1, 64, 64]} />

          <meshPhysicalMaterial
            color="#FFB347"
            emissive="#FF8C00"
            emissiveIntensity={8}
            roughness={0.45}
            metalness={0.05}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* ========================= */}
        {/* ORBIT RING 1 */}
        {/* ========================= */}

        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[2.2, 0.01, 16, 300]} />

          <meshBasicMaterial
            color="#67E8F9"
            transparent
            opacity={0.12}
          />
        </mesh>

        {/* ========================= */}
        {/* ORBIT RING 2 */}
        {/* ========================= */}

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.6, 0.01, 16, 300]} />

          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.08}
          />
        </mesh>

        {/* ========================= */}
        {/* ORBIT RING 3 */}
        {/* ========================= */}

        <mesh rotation={[0.8, 1, 0]}>
          <torusGeometry args={[2.9, 0.008, 16, 300]} />

          <meshBasicMaterial
            color="#7DD3FC"
            transparent
            opacity={0.06}
          />
        </mesh>

        {/* ========================= */}
        {/* CAMERA */}
        {/* ========================= */}
        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>
    </div>
  );
}