import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

import { useRef } from "react";

import * as THREE from "three";

export function SunMaterial() {

  const materialRef =
    useRef<THREE.MeshStandardMaterial>(null);

  const noiseTexture =
    useLoader(
      TextureLoader,
      "/textures/plasma-noise.jpg"
    );

  noiseTexture.wrapS =
    THREE.RepeatWrapping;

  noiseTexture.wrapT =
    THREE.RepeatWrapping;

  useFrame((state, delta) => {

    noiseTexture.offset.x += delta * 0.01;
    noiseTexture.offset.y += delta * 0.005;
  });

  return (

    <mesh>

      <sphereGeometry args={[1, 128, 128]} />

      <meshStandardMaterial
        ref={materialRef}
        map={noiseTexture}
        emissiveMap={noiseTexture}
        emissive={"#ff7b00"}
        emissiveIntensity={2.2}
        color={"#ffb347"}
        roughness={1}
        metalness={0}
      />

    </mesh>
  );
}