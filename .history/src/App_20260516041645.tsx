import {
    Environment,
    OrbitControls
} from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import {
    Bloom,
    EffectComposer,
    Noise,
    Vignette,
} from "@react-three/postprocessing";
import { SunCore } from "./graphics/holograms/SunCore";
import { VeinLayer } from "./graphics/holograms/VeinLayer";
import { SunAtmosphere } from "./graphics/atmosphere/SunAtmosphere";
import { SunMaterial } from "./graphics/materials/SunMaterial";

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
        <SunCore />
        <SunMaterial />
        <SunAtmosphere />
        <VeinLayer />
        <ambientLight intensity={0.15} />

        <pointLight
          position={[0, 0, 0]}
          intensity={18}
          color="#ff9f1c"
        />

        {/* Controls */}
        <OrbitControls enablePan={false} />

        {/* Postprocessing */}
        <EffectComposer>
          <Bloom
            intensity={0.08}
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