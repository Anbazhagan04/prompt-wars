// uniform float uTime;

// varying vec3 vPosition;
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

//     for(int i = 0; i < 6; i++) {

//         value += amplitude * noise(st);

//         st *= 2.0;

//         amplitude *= 0.5;
//     }

//     return value;
// }

// void main() {

//     vec3 p = normalize(vPosition);

// float u =
//     atan(p.z, p.x) / (2.0 * 3.1415926) + 0.5;

// float v =
//     p.y * 0.5 + 0.5;

// vec2 uv = vec2(u, v);

//     vec2 centeredUv = uv - 0.5;

//     float dist = length(centeredUv);

//     // Sphere mask
//     float sphere =
//         smoothstep(0.52, 0.42, dist);

//     // Animated coordinates
//     vec2 flowUv = uv * 4.5;

//     flowUv.x += uTime * 0.04;
//     flowUv.y += sin(uTime * 0.15) * 0.05;

//     // Fractal plasma
//     float n1 = fbm(flowUv);

//     float n2 =
//         fbm(flowUv * 2.0 + n1);

//     float plasma =
//         n1 * 0.7 +
//         n2 * 0.3;

//     // Vein extraction
//     float veins =
//         smoothstep(
//             0.62,
//             0.78,
//             plasma
//         );

//     // Fresnel
//     float fresnel =
//         smoothstep(
//             0.2,
//             0.75,
//             dist
//         );

//     // DARK GOLD BASE
//     vec3 base =
//         vec3(0.08, 0.03, 0.005);

//     // MID GOLD
//     vec3 gold =
//         vec3(0.75, 0.38, 0.08);

//     // HOT ENERGY
//     vec3 hot =
//         vec3(1.0, 0.72, 0.35);

//     // Controlled blending
//     vec3 color =
//         mix(base, gold, plasma);

//     // Plasma veins
//     color =
//         mix(color, hot, veins * 0.6);

//     // Edge glow
//     color += fresnel * 0.08;

//     // Contain inside sphere
//     color *= sphere;

//     gl_FragColor =
//         vec4(color, 1.0);
// }