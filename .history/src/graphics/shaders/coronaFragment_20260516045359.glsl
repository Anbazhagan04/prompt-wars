uniform float uTime;

varying vec3 vNormal;

void main() {

    float fresnel =
        pow(
            1.0 -
            abs(dot(
                normalize(vNormal),
                vec3(0.0, 0.0, 1.0)
            )),
            4.5
        );

    float pulse =
        sin(uTime * 1.5) * 0.5 + 0.5;

   float intensity =
    pow(fresnel*1.2, 1.5) *
    (0.12 + pulse * 0.04);

    vec3 color =
        vec3(1.0, 0.55, 0.08)
        * intensity;

    gl_FragColor =
    vec4(
        color,
        intensity * 0.35
    );
}