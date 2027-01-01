"use client";

import * as React from "react";
import { Canvas } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import { TreeGeometry } from "./TreeGeometry";
import { TreeLighting } from "./TreeLighting";
import { TreeParticles } from "./TreeParticles";

export function TreeScene() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0"
      style={{ width: "100vw", height: "100vh" }}
    >
      <Canvas
        camera={{ position: [0, 2, 8], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <TreeLighting />
        <TreeGeometry />
        <TreeParticles />
      </Canvas>
    </div>
  );
}
export default TreeScene;
