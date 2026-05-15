// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// import * as THREE from "three";

// export function SunCore() {

//   const meshRef =
//     useRef<THREE.Mesh>(null);

//   useFrame((state, delta) => {

//     if (!meshRef.current) return;

//     meshRef.current.rotation.y += delta * 0.02;
//   });

//   return (
//     <mesh ref={meshRef}>

//       <sphereGeometry args={[1, 128, 128]} />

//       {/* <meshStandardMaterial
//         color="#ff9f1c"
//         emissive="#ff7b00"
//         emissiveIntensity={2.5}
//         roughness={1}
//         metalness={0}
//       /> */}

//     </mesh>
//   );
// }