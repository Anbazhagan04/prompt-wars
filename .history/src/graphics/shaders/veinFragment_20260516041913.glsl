// uniform float uTime;

// varying vec2 vUv;

// float random(vec2 st) {
//     return fract(
//         sin(dot(st.xy, vec2(12.9898,78.233)))
//         * 43758.5453123
//     );
// }

// float noise(vec2 st) {

//     vec2 i = floor(st);
//     vec2 f = fract(st);

//     float a = random(i);
//     float b = random(i + vec2(1.0, 0.0));
//     float c = random(i + vec2(0.0, 1.0));
//     float d = random(i + vec2(1.0, 1.0));

//     vec2 u = f * f * (3.0 - 2.0 * f);

//     return mix(a, b, u.x)
//          + (c - a) * u.y * (1.0 - u.x)
//          + (d - b) * u.x * u.y;
// }

// float fbm(vec2 st) {

//     float value = 0.0;
//     float amplitude = 0.5;

//     for(int i = 0; i < 5; i++) {

//         value += amplitude * noise(st);

//         st *= 2.0;

//         amplitude *= 0.5;
//     }

//     return value;
// }

// void main() {

//     vec2 uv = vUv;

//     vec2 flowUv = uv * 6.0;

//     flowUv.x += uTime * 0.05;

//     float n =
//         fbm(flowUv);

//     // Thin plasma crack extraction
//     float veins =
//         smoothstep(
//             0.72,
//             0.82,
//             n
//         );

//     // Sphere mask
//     vec2 centeredUv = uv - 0.5;

//     float dist =
//         length(centeredUv);

//     float sphere =
//         smoothstep(0.52, 0.42, dist);

//     // Bright plasma veins
//     vec3 color =
//         vec3(1.0, 0.75, 0.25)
//         * veins;

//     color *= sphere;

//     gl_FragColor =
//         vec4(color, veins * 0.8);
// }