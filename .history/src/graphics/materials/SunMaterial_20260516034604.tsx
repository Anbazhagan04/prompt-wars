import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

import { useMemo } from "react";

import * as THREE from "three";

export function SunMaterial() {

  const noiseTexture =
    useLoader(
      TextureLoader,
      "/textures/plasma-noise.jpg"
    );

  const configuredTexture =
  useMemo(() => {

    // eslint-disable-next-line react-hooks/immutability
    noiseTexture.wrapS =
      THREE.RepeatWrapping;

    // eslint-disable-next-line react-hooks/immutability
    noiseTexture.wrapT =
      THREE.RepeatWrapping;

    noiseTexture.repeat.set(2, 2);

    return noiseTexture;

  }, [noiseTexture]);

  useFrame((state, delta) => {

    Error: This value cannot be modified

Modifying a value returned from a hook is not allowed. Consider moving the modification into the hook where the value is constructed.

C:\Work\Project Files\Dexie\dexie-core\src\graphics\materials\SunMaterial.tsx:35:5
  33 |   useFrame((state, delta) => {
  34 |
> 35 |     configuredTexture.offset.x += delta * 0.01;
     |     ^^^^^^^^^^^^^^^^^^^^^^^^ `configuredTexture` cannot be modified
  36 |
  37 |     configuredTexture.offset.y += delta * 0.005;
  38 |   });eslintreact-hooks/immutability
  });

  return (

    <mesh>

      <sphereGeometry args={[1, 128, 128]} />

      <meshStandardMaterial
        map={configuredTexture}
        emissiveMap={configuredTexture}
        emissive={"#ff7b00"}
        emissiveIntensity={2.2}
        color={"#ffb347"}
        roughness={1}
        metalness={0}
      />

    </mesh>
  );
}