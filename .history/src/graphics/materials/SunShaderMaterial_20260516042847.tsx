import { shaderMaterial } from "@react-three/drei";
import * as THREE from "three";

import vertexShader from "../shaders/sunVertex.glsl";
import fragmentShader from "../shaders/sunFragment.glsl";

export const SunShaderMaterial =
  shaderMaterial(
    {
      uTime: 0,
    },

    vertexShader,
    fragmentShader
  );

declare module "@react-three/fiber" {
  interface ThreeElements {
    sunShaderMaterial:
      ThreeElements["shaderMaterial"];
  }
}