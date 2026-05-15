import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

function TestSphere() {
  return (
    <mesh>
      <sphereGeometry args={[1, 64, 64]} />
      <meshBasicMaterial color="#ff9900" />
    </mesh>
  );
}

export default function App() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#050816" }}>
      <Canvas
        camera={{
          position: [0, 0, 5],
          fov: 45,
        }}
        gl={{
          antialias: true,
        }}
        dpr={[1, 2]}
      >
        {/* Ambient atmosphere */}
        <fog attach="fog" args={["#050816", 5, 15]} />

        {/* Test object */}
        <TestSphere />

        {/* Camera controls */}
        <OrbitControls />

        {/* Cinematic postprocessing */}
        <EffectComposer>
          <Bloom
            intensity={2}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}