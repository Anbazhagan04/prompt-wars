import * as THREE from "three";

import { useFrame, extend } from "@react-three/fiber";

import { useRef } from "react";

import { CoronaShaderMaterial }
from "../materials/CoronaShaderMaterial";

extend({ CoronaShaderMaterial });

export function CoronaShell() {

    const materialRef = useRef<any>(null);

    useFrame((state, delta) => {

        if (!materialRef.current) return;

        materialRef.current.uTime += delta;
    });

    return (

        <mesh scale={1.22}>

            <sphereGeometry args={[1, 256, 256]} />

            <coronaShaderMaterial
                ref={materialRef}
                transparent
                emissiveIntensity={0.2}
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
                depthWrite={false}
            />

        </mesh>
    );
}