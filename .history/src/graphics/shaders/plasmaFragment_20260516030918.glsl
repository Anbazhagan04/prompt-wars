uniform float uTime;

varying vec2 vUv;

float random(vec2 st) {
    return fract(
        sin(dot(st.xy, vec2(12.9898,78.233)))
        * 43758.5453123
    );
}

float noise(vec2 st) {

    vec2 i = floor(st);
    vec2 f = fract(st);

    float a = random(i);
    float b = random(i + vec2(1.0, 0.0));
    float c = random(i + vec2(0.0, 1.0));
    float d = random(i + vec2(1.0, 1.0));

    vec2 u = f * f * (3.0 - 2.0 * f);

    return mix(a, b, u.x)
         + (c - a) * u.y * (1.0 - u.x)
         + (d - b) * u.x * u.y;
}

void main() {

    vec2 uv = vUv * 4.0;

    float t = uTime * 0.15;

    // Layered noise
    float n1 = noise(uv + t);
    float n2 = noise(uv * 2.0 - t);
    float n3 = noise(uv * 4.0 + t);

    float combined =
        n1 * 0.6 +
        n2 * 0.3 +
        n3 * 0.1;

    // Plasma veins
    float veins =
        smoothstep(
            0.55,
            0.75,
            combined
        );

    // Sphere mask
    vec2 centeredUv = vUv - 0.5;
    float dist = length(centeredUv);

    float sphereMask =
        smoothstep(0.5, 0.45, dist);

    // Fresnel edge
    float fresnel =
        smoothstep(0.2, 0.75, dist);

    // Dark molten core
    vec3 baseColor =
        vec3(0.18, 0.07, 0.01);

    // Golden plasma
    vec3 plasmaColor =
        vec3(1.0, 0.55, 0.08);

    // Bright veins
    vec3 veinColor =
        vec3(1.0, 0.85, 0.45);

    vec3 color =
        mix(baseColor, plasmaColor, combined);

    color =
        mix(color, veinColor, veins);

    // Rim glow
    color += fresnel * 0.15;

    color *= sphereMask;

    gl_FragColor =
        vec4(color, 1.0);
}