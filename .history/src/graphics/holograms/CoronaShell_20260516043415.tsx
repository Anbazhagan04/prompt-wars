import * as THREE from "three";

export function CoronaShell() {

    return (

        <mesh scale={1.15}>

            <sphereGeometry args={[1, 256, 256]} />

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