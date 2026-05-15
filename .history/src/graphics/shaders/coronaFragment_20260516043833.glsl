uniform float uTime;

varying vec3 vNormal;

void main() {

    float fresnel =
        pow(
            1.0 -
            dot(
                normalize(vNormal),
                vec3(0.0, 0.0, 1.0)
            ),
            2.5
        );

    float pulse =
        sin(uTime * 2.0) * 0.5 + 0.5;

    float intensity =
        fresnel * (0.6 + pulse * 0.3);

    vec3 color =
        vec3(1.0, 0.55, 0.08)
        * intensity;

    gl_FragColor =
        vec4(color, intensity * 0.45);
}