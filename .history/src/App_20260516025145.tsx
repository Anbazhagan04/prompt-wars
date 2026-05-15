import { Canvas } from "@react-three/fiber";
export const renderConfig = {
  background: "#050816",

  bloom: {
    intensity: 1.2,
    luminanceThreshold: 0.1,
    luminanceSmoothing: 0.9,
  },

  camera: {
    fov: 45,
    near: 0.1,
    far: 1000,
  },
};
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
      </Canvas>
    </div>
  );
}