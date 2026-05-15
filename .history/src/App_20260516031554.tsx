import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Float,
} from "@react-three/drei";
import { PlasmaSphere } from "./graphics/holograms/PlasmaSphere";
import {
  EffectComposer,
  Bloom,
  Vignette,
  Noise,
} from "@react-three/postprocessing";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

import * as THREE from "three";

import vertexShader from "../shaders/plasmaVertex.glsl";
import fragmentShader from "../shaders/veinFragment.glsl";

export function VeinLayer() {

  const materialRef =
    useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }) => {

    if (!materialRef.current) return;

    materialRef.current.uniforms.uTime.value =
      clock.elapsedTime;
  });

  return (
    <mesh scale={1.01}>
      <sphereGeometry args={[0.8, 128, 128]} />

      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        uniforms={{
          uTime: { value: 0 },
        }}
      />
    </mesh>
  );
}
function TestSphere() {
  return (
    <Float
      speed={2}
      rotationIntensity={0.2}
      floatIntensity={0.5}
    >
      <mesh>
        <sphereGeometry args={[1, 128, 128]} />

        <meshStandardMaterial
          color="#ff9900"
          emissive="#ff6600"
          emissiveIntensity={2}
          roughness={0.2}
          metalness={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#030712",
      }}
    >
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
        }}
      >
        {/* Cinematic fog */}
        <fog attach="fog" args={["#030712", 4, 12]} />

        {/* Ambient lighting */}
        <ambientLight intensity={0.3} />

        {/* Main glow light */}
        <pointLight
          position={[0, 0, 3]}
          intensity={15}
          color="#ff6600"
        />

        {/* Rim light */}
        <pointLight
          position={[-4, 2, -2]}
          intensity={4}
          color="#4488ff"
        />

        {/* Environment reflections */}
        <Environment preset="city" />

        {/* Sphere */}
        <PlasmaSphere />

        {/* Controls */}
        <OrbitControls enablePan={false} />

        {/* Postprocessing */}
        <EffectComposer>
          <Bloom
            intensity={0.12}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />

          <Noise opacity={0.02} />

          <Vignette
            eskil={false}
            offset={0.15}
            darkness={1.2}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}