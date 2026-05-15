import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";

import { useMemo, useRef } from "react";
import { CoronaShell } from "../holograms/CoronaShell";
import * as THREE from "three";

export function SunMaterial() {

    const noiseTexture =
        useLoader(
            TextureLoader,
            // "/textures/plasma-noise-2.jpg",
            "/textures/plasma-noise-8.jpg"
        );

    const configuredTexture =
        useMemo(() => {

            // eslint-disable-next-line react-hooks/immutability
            noiseTexture.wrapS =
                THREE.RepeatWrapping;

            // eslint-disable-next-line react-hooks/immutability
            noiseTexture.wrapT =
                THREE.RepeatWrapping;

            noiseTexture.repeat.set(1, 1);
            // eslint-disable-next-line react-hooks/immutability
            noiseTexture.minFilter =
                THREE.LinearFilter;
            // eslint-disable-next-line react-hooks/immutability
            noiseTexture.magFilter =
                THREE.LinearFilter;

            return noiseTexture;

        }, [noiseTexture]);

    useFrame((state, delta) => {

        // eslint-disable-next-line react-hooks/immutability
        configuredTexture.offset.x += delta * 0.1;

        // eslint-disable-next-line react-hooks/immutability
        configuredTexture.offset.y += delta * 0.05;
    });
    const meshRef = useRef<THREE.Mesh>(null);

    return (
        <group>
            <mesh ref={meshRef}>

                <sphereGeometry args={[1, 256, 256]} />

                <meshStandardMaterial
                    map={configuredTexture}
                    emissiveMap={configuredTexture}
                    emissive={"#ff7b00"}
                    emissiveIntensity={16}
                    color={"#ffb347"}
                    roughness={1}
                    metalness={0}
                />

            </mesh>
            <CoronaShell />
        </group>
    );
}