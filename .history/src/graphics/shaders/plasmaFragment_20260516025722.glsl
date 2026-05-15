uniform float uTime;

varying vec2 vUv;

void main() {

    vec2 uv = vUv;

    float glow =
        0.5 +
        0.5 *
        sin(uTime * 2.0 + uv.x * 10.0);

    vec3 color = mix(
        vec3(1.0, 0.4, 0.0),
        vec3(1.0, 1.0, 0.0),
        glow
    );

    gl_FragColor = vec4(color, 1.0);
}