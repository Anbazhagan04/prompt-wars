import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: `
          radial-gradient(circle at center,
          rgba(20,40,80,0.15) 0%,
          #020817 55%,
          #01040B 100%)
        `,
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        {/* Ambient atmosphere */}
        <ambientLight intensity={0.08} />

        {/* Blue holographic environment light */}
        <pointLight
          position={[0, 0, 5]}
          intensity={4}
          color="#1E40AF"
        />

        {/* Warm reactor core light */}
        <pointLight
          position={[0, 0, 0]}
          intensity={2.5}
          color="#FFB347"
        />

        {/* CORE ORB */}
        <mesh>
          <sphereGeometry args={[1, 64, 64]} />

          <meshPhysicalMaterial
            color="#FFC247"
            emissive="#FFB347"
            emissiveIntensity={6}
            roughness={0.35}
            metalness={0.15}
            clearcoat={1}
          />
        </mesh>

        {/* OUTER RING 1 */}
        <mesh rotation={[0, 0, Math.PI / 4]}>
          <torusGeometry args={[2.2, 0.01, 16, 300]} />

          <meshBasicMaterial
            color="#67E8F9"
            transparent
            opacity={0.28}
          />
        </mesh>

        {/* OUTER RING 2 */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.6, 0.01, 16, 300]} />

          <meshBasicMaterial
            color="#38BDF8"
            transparent
            opacity={0.18}
          />
        </mesh>

        {/* OUTER RING 3 */}
        <mesh rotation={[0.8, 1, 0]}>
          <torusGeometry args={[2.9, 0.008, 16, 300]} />

          <meshBasicMaterial
            color="#7DD3FC"
            transparent
            opacity={0.14}
          />
        </mesh>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.4}
        />
      </Canvas>
    </div>
  );
}