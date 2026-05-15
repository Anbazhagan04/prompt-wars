import * as THREE from "three";

export function CoronaShell() {

    return (

        <mesh scale={1.15}>

            <sphereGeometry args={[1, 256, 256]} />

            <meshBasicMaterial
                color={"#ff9a1f"}
                transparent
                opacity={0.108}
                blending={THREE.AdditiveBlending}
                side={THREE.BackSide}
            />

        </mesh>
    );
}