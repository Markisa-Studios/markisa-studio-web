"use client";

import * as React from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { CatmullRomCurve3, TubeGeometry, Vector3, MeshStandardMaterial } from "three";

interface Branch {
  points: Vector3[];
  radius: number;
  depth: number;
  growthStart: number;
  growthEnd: number;
}

function generateBranches(): Branch[] {
  const branches: Branch[] = [];
  let branchId = 0;

  // Trunk
  branches.push({
    points: [
      new Vector3(0, -5, 0),
      new Vector3(0.1, -3, 0),
      new Vector3(-0.15, -1, 0),
      new Vector3(0.2, 1, 0),
      new Vector3(-0.1, 3, 0),
      new Vector3(0.15, 5, 0),
      new Vector3(0, 7, 0),
      new Vector3(-0.1, 9, 0),
    ],
    radius: 0.25,
    depth: 0,
    growthStart: 0.05,
    growthEnd: 0.35,
  });

  // Root branches
  const rootAngles = [0, 1, 2, 3, 4, 5];
  rootAngles.forEach((i) => {
    const angle = (i / rootAngles.length) * Math.PI * 2;
    const x = Math.cos(angle) * 2;
    const z = Math.sin(angle) * 2;
    branches.push({
      points: [
        new Vector3(0, -5, 0),
        new Vector3(x * 0.3, -5.5, z * 0.3),
        new Vector3(x * 0.6, -6, z * 0.6),
        new Vector3(x, -6.5, z),
        new Vector3(x * 1.2, -7, z * 1.1),
      ],
      radius: 0.06,
      depth: 1,
      growthStart: 0,
      growthEnd: 0.15,
    });
  });

  // Primary branches
  const primaryBranches = [
    { start: [0.1, 3, 0], dir: [-2, 1.5, 0.5], depth: 1 },
    { start: [0.15, 4, 0], dir: [2, 1.5, -0.5], depth: 1 },
    { start: [-0.1, 5, 0], dir: [-1.5, 2, -0.5], depth: 1 },
    { start: [0.1, 6, 0], dir: [2, 2, 0.5], depth: 1 },
    { start: [0, 7, 0], dir: [-1, 2, 0.3], depth: 1 },
  ];

  primaryBranches.forEach((b, i) => {
    const [sx, sy, sz] = b.start;
    const [dx, dy, dz] = b.dir;
    const pts: Vector3[] = [];
    for (let j = 0; j <= 6; j++) {
      const t = j / 6;
      pts.push(new Vector3(
        sx + dx * t + Math.sin(t * 2) * 0.2,
        sy + dy * t,
        sz + dz * t + Math.cos(t * 2) * 0.1
      ));
    }
    branches.push({
      points: pts,
      radius: 0.12 - i * 0.01,
      depth: 1,
      growthStart: 0.2 + i * 0.05,
      growthEnd: 0.4 + i * 0.05,
    });
  });

  // Secondary branches
  const secondaryBranches = [
    { start: [-2, 4.5, 0.5], dir: [-1.5, 1.5, 0.8], parent: 0 },
    { start: [2, 5.5, -0.5], dir: [1.5, 1.5, -0.8], parent: 1 },
    { start: [-1.5, 7, -0.5], dir: [-1, 1.5, -0.5], parent: 2 },
    { start: [2, 8, 0.5], dir: [1.5, 1.5, 0.5], parent: 3 },
    { start: [-0.5, 8.5, 0.3], dir: [-1, 1.5, 0.3], parent: 4 },
    { start: [-3, 6, 1], dir: [-1, 1, 0.5], parent: 0 },
    { start: [3.5, 6.5, -1], dir: [1, 1, -0.5], parent: 1 },
  ];

  secondaryBranches.forEach((b, i) => {
    const [sx, sy, sz] = b.start;
    const [dx, dy, dz] = b.dir;
    const pts: Vector3[] = [];
    for (let j = 0; j <= 5; j++) {
      const t = j / 5;
      pts.push(new Vector3(
        sx + dx * t + Math.sin(t * 3) * 0.15,
        sy + dy * t,
        sz + dz * t + Math.cos(t * 3) * 0.1
      ));
    }
    branches.push({
      points: pts,
      radius: 0.06,
      depth: 2,
      growthStart: 0.35 + i * 0.03,
      growthEnd: 0.55 + i * 0.03,
    });
  });

  // Tertiary branches (canopy)
  const tertiaryBranches = [
    { start: [-3.5, 6, 1], dir: [-0.8, 1, 0.3] },
    { start: [4, 7, -1], dir: [0.8, 1, -0.3] },
    { start: [-2.5, 8.5, -0.5], dir: [-0.6, 0.8, -0.3] },
    { start: [3, 9, 0.5], dir: [0.6, 0.8, 0.3] },
    { start: [0, 9, 0], dir: [0.5, 1, 0.2] },
    { start: [-1, 8, 0.2], dir: [-0.5, 1, -0.2] },
  ];

  tertiaryBranches.forEach((b, i) => {
    const [sx, sy, sz] = b.start;
    const [dx, dy, dz] = b.dir;
    const pts: Vector3[] = [];
    for (let j = 0; j <= 4; j++) {
      const t = j / 4;
      pts.push(new Vector3(
        sx + dx * t,
        sy + dy * t,
        sz + dz * t
      ));
    }
    branches.push({
      points: pts,
      radius: 0.04,
      depth: 3,
      growthStart: 0.5 + i * 0.03,
      growthEnd: 0.7 + i * 0.03,
    });
  });

  return branches;
}

const branches = generateBranches();

export function TreeGeometry() {
  const groupRef = React.useRef<THREE.Group>(null);
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
      setProgress(scrollProgress);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const branchMeshes = React.useMemo(() => {
    return branches.map((branch, i) => {
      const curve = new CatmullRomCurve3(branch.points, false, "centripetal", 0.5);
      const geometry = new TubeGeometry(curve, 32, branch.radius, 8, false);
      return { geometry, branch };
    });
  }, []);

  const trunkMaterial = React.useMemo(
    () => new MeshStandardMaterial({ color: "#1b2c20", roughness: 0.7, metalness: 0.15 }),
    []
  );
  const branchMaterial = React.useMemo(
    () => new MeshStandardMaterial({ color: "#456b4a", roughness: 0.6, metalness: 0.1 }),
    []
  );
  const rootMaterial = React.useMemo(
    () => new MeshStandardMaterial({ color: "#1b2c20", roughness: 0.8, metalness: 0.05 }),
    []
  );
  const canopyMaterial = React.useMemo(
    () => new MeshStandardMaterial({
      color: "#a4d65e",
      roughness: 0.4,
      metalness: 0.1,
      emissive: "#a4d65e",
      emissiveIntensity: 0.15,
      transparent: true,
      opacity: 0.85,
    }),
    []
  );

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {branchMeshes.map((bm, i) => {
        const { branch } = bm;
        const growth = Math.max(0, Math.min((progress - branch.growthStart) / (branch.growthEnd - branch.growthStart), 1));
        if (growth <= 0) return null;

        const material =
          branch.depth === 0 ? trunkMaterial :
          branch.depth === 1 ? branchMaterial :
          branch.depth === 2 ? branchMaterial :
          branchMaterial;

        return (
          <mesh key={i} geometry={bm.geometry} material={material} scale={[growth, growth, growth]} />
        );
      })}

      {/* Canopy leaves */}
      {progress > 0.5 && (() => {
        const leafPositions = [
          [-4.5, 7.5, 0.5], [-3.5, 8.5, -0.5], [-2, 9, 0.8],
          [3.5, 7, -0.5], [4.5, 8, 0.5], [2, 9, -0.8],
          [0, 10, 0], [-1, 9.5, 0.3], [1.5, 10, -0.3],
          [-2.5, 7, 1], [3, 7.5, -1], [0.5, 9, 0.5],
        ];
        const leafGrowth = Math.max(0, Math.min((progress - 0.5) * 2, 1));
        return leafPositions.map((pos, i) => (
          <mesh key={`leaf-${i}`} position={pos as [number, number, number]} scale={leafGrowth}>
            <sphereGeometry args={[0.12 + Math.random() * 0.08, 8, 8]} />
            <meshStandardMaterial
              color="#a4d65e"
              emissive="#456b4a"
              emissiveIntensity={0.2}
              roughness={0.5}
              transparent
              opacity={0.8}
            />
          </mesh>
        ));
      })()}
    </group>
  );
}
