import * as THREE from "three";

export function SunAtmosphere() {

  return (

    <mesh scale={1.15}>

      <sphereGeometry args={[1, 128, 128]} />

      <meshBasicMaterial
        color="#ffb347"
        transparent
        opacity={0.009}
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
      />

    </mesh>
  );
}