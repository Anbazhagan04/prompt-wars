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

float fbm(vec2 st) {

    float value = 0.0;
    float amplitude = 0.5;

    for(int i = 0; i < 5; i++) {
        value += amplitude * noise(st);

        st *= 2.0;
        amplitude *= 0.5;
    }

    return value;
}

void main() {

    vec2 uv = vUv;

    vec2 centeredUv = uv - 0.5;

    float dist = length(centeredUv);

    // Sphere mask
    float sphere =
        smoothstep(0.5, 0.42, dist);

    // Animated coordinates
    vec2 flowUv = uv * 5.0;

    flowUv.x += uTime * 0.08;
    flowUv.y += sin(uTime * 0.2) * 0.1;

    // Fractal turbulence
    float n =
        fbm(flowUv);

    float n2 =
        fbm(flowUv * 2.0 + n);

    float plasma =
        n + n2 * 0.5;

    // Fire veins
    float veins =
        smoothstep(
            0.55,
            0.8,
            plasma
        );

    // Rim fresnel
    float fresnel =
        smoothstep(
            0.15,
            0.75,
            dist
        );

    // Dark molten base
    vec3 base =
        vec3(0.1, 0.03, 0.005);

    // Golden fire
    vec3 fire =
        vec3(1.0, 0.45, 0.05);

    // Bright hot plasma
    vec3 hot =
        vec3(1.0, 0.85, 0.45);

    vec3 color =
        mix(base, fire, plasma);

    color =
        mix(color, hot, veins);

    // Edge glow
    color += fresnel * 0.18;

    // Outer glow fade
    color *= sphere;

    gl_FragColor =
        vec4(color, 1.0);
}