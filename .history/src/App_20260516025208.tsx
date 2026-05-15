import { Canvas } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export default function App() {
  return (
    <div className="w-screen h-screen bg-black">
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
        }}
      >
        import { EffectComposer, Bloom } from "@react-three/postprocessing";
      </Canvas>
    </div>
  );
}