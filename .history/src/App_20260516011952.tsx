import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#020817",
      }}
    >
      <Canvas camera={{ position: [0, 0, 8] }}>
        {/* Ambient Light */}
        <ambientLight intensity={0.5} />

        {/* Blue Point Light */}
        <pointLight position={[0, 0, 0]} intensity={15} color="#38BDF8" />

        {/* Core Orb */}
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={3}
          />
        </mesh>

        {/* Camera Controls */}
        <OrbitControls />
      </Canvas>
    </div>
  );
}