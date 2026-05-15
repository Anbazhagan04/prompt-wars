uniform float uTime;

varying vec2 vUv;

float random(vec2 st) {
    return fract(
        sin(dot(st.xy, vec2(12.9898,78.233)))
        * 43758.5453123
    );
}

void main() {

    vec2 uv = vUv;

    vec2 centeredUv = uv - 0.5;

    float dist = length(centeredUv);

    // Fresnel rim
    float fresnel =
        smoothstep(0.2, 0.8, dist);

    // Moving plasma waves
    float wave1 =
        sin((uv.x * 10.0) + uTime * 1.2);

    float wave2 =
        sin((uv.y * 14.0) - uTime * 1.8);

    float plasma =
        wave1 * wave2;

    plasma =
        0.5 + 0.5 * plasma;

    // Additional turbulence
    float turbulence =
        sin((uv.x + uv.y) * 20.0 + uTime * 2.0);

    turbulence =
        0.5 + 0.5 * turbulence;

    plasma += turbulence * 0.2;

    // Create bright plasma veins
    float veins =
        smoothstep(
            0.75,
            0.95,
            plasma
        );

    // Dark molten gold base
    vec3 baseColor =
        vec3(0.45, 0.18, 0.02);

    // Orange energy
    vec3 energyColor =
        vec3(1.0, 0.55, 0.08);

    // Hot bright veins
    vec3 veinColor =
        vec3(1.0, 0.9, 0.55);

    vec3 color =
        mix(baseColor, energyColor, plasma);

    color =
        mix(color, veinColor, veins);

    // Rim energy
    color += fresnel * 0.25;

    gl_FragColor =
        vec4(color, 1.0);
}