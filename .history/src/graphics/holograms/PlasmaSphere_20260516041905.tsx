// import { useFrame } from "@react-three/fiber";
// import { useRef } from "react";

// import * as THREE from "three";

// import vertexShader from "../shaders/plasmaVertex.glsl";
// import fragmentShader from "../shaders/plasmaFragment.glsl";

// export function PlasmaSphere() {
//   const materialRef = useRef<THREE.ShaderMaterial>(null);

//   useFrame(({ clock }) => {
//     if (!materialRef.current) return;

//     materialRef.current.uniforms.uTime.value =
//       clock.elapsedTime;
//   });

//   return (
//     <mesh>
//       <sphereGeometry args={[0.8, 128, 128]} />

//       {/* <shaderMaterial
//         ref={materialRef}
//         vertexShader={vertexShader}
//         fragmentShader={fragmentShader}
//         uniforms={{
//           uTime: { value: 0 },
//         }}
//       /> */}
//     </mesh>
//   );
// }