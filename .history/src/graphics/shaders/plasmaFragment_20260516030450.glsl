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

    float fresnel =
        smoothstep(0.2, 0.8, dist);

    float wave1 =
        sin((uv.x * 8.0) + uTime * 1.5);

    float wave2 =
        sin((uv.y * 12.0) - uTime * 2.0);

    float energy =
        wave1 * wave2;

    energy =
        0.5 + 0.5 * energy;

    float noise =
        random(uv + uTime * 0.05);

    energy += noise * 0.12;

    vec3 darkColor =
        vec3(1.0, 0.25, 0.0);

    vec3 brightColor =
        vec3(1.0, 0.95, 0.7);

    vec3 color =
        mix(darkColor, brightColor, energy);

    color += fresnel * 0.4;

    gl_FragColor =
        vec4(color, 1.0);
}