uniform float uTime;

varying vec2 vUv;
varying vec3 vNormal;

float random(vec2 st) {
    return fract(
        sin(dot(st.xy,
        vec2(12.9898,78.233)))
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

    vec2 uv = vUv;

    float n =
        noise(uv * 6.0 + uTime * 0.08);

    float n2 =
        noise(uv * 12.0 - uTime * 0.05);

    float plasma =
        smoothstep(
            0.25,
            0.9,
            n + n2 * 0.5
        );

    vec3 darkColor =
        vec3(0.8, 0.25, 0.02);

    vec3 brightColor =
        vec3(1.0, 0.75, 0.15);

    vec3 color =
        mix(
            darkColor,
            brightColor,
            plasma
        );

    float fresnel =
        pow(
            1.0 -
            dot(
                normalize(vNormal),
                vec3(0.0,0.0,1.0)
            ),
            2.5
        );

    color += fresnel * 0.35;

    gl_FragColor =
        vec4(color, 1.0);
}