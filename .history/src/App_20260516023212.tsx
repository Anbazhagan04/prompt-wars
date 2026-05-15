import { Line, OrbitControls, PointMaterial, Points } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Bloom,
  EffectComposer,
} from "@react-three/postprocessing";
import { useRef } from "react";
import * as THREE from "three";
import {
  AdditiveBlending,
  ArcCurve,
  CatmullRomCurve3,
  Vector3,
  DoubleSide,
} from "three";
function PlasmaSurface({
  radius = 2,
  color = "#FFB347",
  rotation = [0, 0, 0],
}: {
  radius?: number;
  color?: string;
  rotation?: [number, number, number];
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ref.current.rotation.y =
      t * 0.12;

    ref.current.rotation.z =
      Math.sin(t * 0.25) * 0.3;
  });

  return (
    <mesh
      ref={ref}
      rotation={rotation}
    >
      <torusGeometry
        args={[
          radius,
          0.12,
          32,
          300,
          Math.PI * 0.7,
        ]}
      />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.09}
        blending={AdditiveBlending}
        depthWrite={false}
        side={DoubleSide}
      />
    </mesh>
  );
}
function HolographicBand({
  radius = 2.2,
  tube = 0.045,
  arc = Math.PI * 1.2,
  rotation = [0, 0, 0],
  color = "#FFB347",
}: {
  radius?: number;
  tube?: number;
  arc?: number;
  rotation?: [number, number, number];
  color?: string;
}) {
  const ref = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ref.current.rotation.z += 0.002;
    ref.current.rotation.y =
      Math.sin(t * 0.3) * 0.2;
  });

  return (
    <mesh
      ref={ref}
      rotation={rotation}
    >
      <torusGeometry
        args={[
          radius,
          tube,
          32,
          200,
          arc,
        ]}
      />

      <meshBasicMaterial
        color={color}
        transparent
        opacity={0.22}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </mesh>
  );
}
function EnergyFilament({
  radius = 1.4,
  color = "#FFB347",
}: {
  radius?: number;
  color?: string;
}) {
  const lineRef = useRef<any>(null!);

  const points = [];

  for (let i = 0; i < 20; i++) {
    const angle = (i / 20) * Math.PI * 2;

    const distortion =
      Math.sin(i * 1.7) * 0.22 +
      Math.cos(i * 0.8) * 0.15;

    const x =
      Math.cos(angle) *
      (radius + distortion);

    const y =
      Math.sin(angle) *
      (radius + distortion * 0.7);

    const z =
      Math.sin(angle * 2.3) * 0.55 +
      Math.cos(i * 1.5) * 0.18;

    points.push(new Vector3(x, y, z));
  }

  const curve = new CatmullRomCurve3(
    points,
    true
  );

  const curvePoints =
    curve.getPoints(120);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    if (lineRef.current) {
      lineRef.current.rotation.y =
        t * 0.3;

      lineRef.current.rotation.x =
        Math.sin(t * 0.4) * 0.4;
    }
  });

  return (
    <group ref={lineRef}>
      <Line
        points={curvePoints}
        color={color}
        lineWidth={1.2}
        transparent
        opacity={0.55}
      />
    </group>
  );
}

function Core() {
  const coreRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    const pulse =
      1 + Math.sin(t * 2.2) * 0.09;

    coreRef.current.scale.set(
      pulse,
      pulse,
      pulse
    );

    const material =
      coreRef.current.material as THREE.MeshPhysicalMaterial;

    material.emissiveIntensity =
      4.2 + Math.sin(t * 2.2) * 1.1;
  });

  return (
    <mesh ref={coreRef}>
      <sphereGeometry args={[0.35, 64, 64]} />

      <meshPhysicalMaterial
        color="#ffa600"
        emissive="#ff9a20"
        emissiveIntensity={5}
        roughness={0.45}
        metalness={0.05}
        clearcoat={0.6}
      />
    </mesh>
  );
}
function FragmentArc({
  radius = 2,
  start = 0,
  end = Math.PI / 2,
  color = "#67E8F9",
  rotation = [0, 0, 0],
}: {
  radius?: number;
  start?: number;
  end?: number;
  color?: string;
  rotation?: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null!);

  const curve = new ArcCurve(
    0,
    0,
    radius,
    start,
    end,
    false
  );

  const points = curve.getPoints(80);

  const vectors = points.map(
    (p) => new Vector3(p.x, p.y, 0)
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ref.current.rotation.y =
      t * 0.12;

    ref.current.rotation.z =
      Math.sin(t * 0.2) * 0.5;
  });

  return (
    <group
      ref={ref}
      rotation={rotation}
    >
      <Line
        points={vectors}
        color={color}
        lineWidth={1.4}
        transparent
        opacity={0.16}
      />
    </group>
  );
}

function TurbulenceFilament() {
  const ref = useRef<THREE.Group>(null!);

  const points = [];

  for (let i = 0; i < 80; i++) {
    const t = i / 80;

    const angle =
      t * Math.PI * 4.5;

    const radius =
      2 +
      Math.sin(i * 0.7) * 0.35 +
      Math.cos(i * 1.3) * 0.18;

    const x =
      Math.cos(angle) * radius;

    const y =
      Math.sin(angle * 0.8) *
      radius *
      0.6;

    const z =
      Math.sin(angle * 1.7) * 0.45;

    points.push(
      new Vector3(x, y, z)
    );
  }

  const curve = new CatmullRomCurve3(
    points,
    true
  );

  const curvePoints =
    curve.getPoints(300);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ref.current.rotation.y =
      t * 0.22;

    ref.current.rotation.z =
      Math.sin(t * 0.3) * 0.4;
  });

  return (
    <group ref={ref}>
      <Line
        points={curvePoints}
        color="#FFB347"
        lineWidth={1.4}
        transparent
        opacity={0.55}
      />
    </group>
  );
}

function PlasmaParticles() {
  const ref = useRef<THREE.Points>(null!);

  const particleCount = 1200;

  const positions = new Float32Array(
    particleCount * 3
  );

  for (let i = 0; i < particleCount; i++) {
    const radius =
      1.6 + Math.random() * 1.2;

    const theta =
      Math.random() * Math.PI * 2;

    const phi =
      Math.random() * Math.PI;

    positions[i * 3] =
      radius *
      Math.sin(phi) *
      Math.cos(theta);

    positions[i * 3 + 1] =
      radius *
      Math.sin(phi) *
      Math.sin(theta) *
      0.7;

    positions[i * 3 + 2] =
      radius *
      Math.cos(phi);
  }

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    ref.current.rotation.y =
      t * 0.03;

    ref.current.rotation.x =
      Math.sin(t * 0.08) * 0.15;
  });

  return (
    <Points
      ref={ref}
      positions={positions}
      stride={3}
      frustumCulled
    >
      <PointMaterial
        transparent
        color="#FFD089"
        size={0.028}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

function PlasmaRibbon({
  radius = 2,
  color = "#FFB347",
  rotation = [0, 0, 0],
}: {
  radius?: number;
  color?: string;
  rotation?: [number, number, number];
}) {
  const groupRef = useRef<THREE.Group>(null!);

  const ribbons = [];

  for (let r = 0; r < 6; r++) {
    const points = [];

    const widthNoise =
      0.08 + Math.random() * 0.12;

    for (let i = 0; i < 120; i++) {
      const t = i / 120;

      const angle =
        t * Math.PI * 1.6;

      const localRadius =
        radius +
        Math.sin(i * 0.22 + r) * 0.18 +
        Math.cos(i * 0.11) * 0.08;

      const x =
        Math.cos(angle) *
        localRadius;

      const y =
        Math.sin(angle) *
        localRadius *
        0.72;

      const z =
        Math.sin(i * 0.15 + r) *
        0.12;

      points.push(
        new Vector3(x, y, z)
      );
    }

    ribbons.push({
      points,
      widthNoise,
      opacity:
        0.04 + Math.random() * 0.12,
    });
  }

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();

    groupRef.current.rotation.y =
      t * 0.08;

    groupRef.current.rotation.z =
      Math.sin(t * 0.18) * 0.25;
  });

  return (
    <group
      ref={groupRef}
      rotation={rotation}
    >
      {ribbons.map((ribbon, idx) => (
        <Line
          key={idx}
          points={ribbon.points}
          color={color}
          lineWidth={ribbon.widthNoise}
          transparent
          opacity={ribbon.opacity}
        />
      ))}
    </group>
  );
}

export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
        background: `
          radial-gradient(
            circle at center,
            rgba(20,40,80,0.03) 0%,
            #020817 45%,
            #01040B 100%
          )
        `,
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        {/* Ambient Darkness */}
        <ambientLight intensity={0.08} />

        {/* Blue Holographic Environment */}
        <pointLight
          position={[0, 0, 5]}
          intensity={4}
          color="#1E40AF"
        />

        {/* Warm Reactor Core Light */}
        <pointLight
          position={[0, 0, 0]}
          intensity={2.5}
          color="#FFB347"
        />

        {/* ========================= */}
        {/* GOLD PLASMA AURA */}
        {/* ========================= */}

        <mesh>
          <sphereGeometry args={[0.98, 64, 64]} />

          <meshBasicMaterial
            color="#FF9D00"
            transparent
            opacity={0.015}
            blending={AdditiveBlending}
            depthWrite={false}
          />
        </mesh>

        {/* ========================= */}
        {/* MAIN CORE */}
        {/* ========================= */}

        <Core />
        {/* <EnergyFilament /> */}
        <EnergyFilament
          radius={1.55}
          color="#F59E0B"
        />
        <TurbulenceFilament />

        <PlasmaParticles />
        <PlasmaRibbon
          radius={2.1}
          rotation={[-0.3, 0.7, 1]}
        />

        <PlasmaRibbon
          radius={3.5}
          rotation={[1.1, -0.2, 0.6]}
          color="#FFD089"
        />

        <PlasmaRibbon
          radius={2.8}
          rotation={[0.7, -1.4, -0.2]}
          color="#F59E0B"
        />

        <PlasmaSurface
          radius={1.9}
          rotation={[0.8, 0.4, 0.2]}
        />

        <PlasmaSurface
          radius={2.35}
          rotation={[1.4, 0.1, 0.9]}
          color="#FFD089"
        />

        <EffectComposer>
          <Bloom
            intensity={1.2}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
          />
        </EffectComposer>

        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.35}
        />
      </Canvas>
    </div>
  );
}