"use client";

import * as React from "react";

export function TreeLighting() {
  return (
    <>
      <ambientLight intensity={0.15} color="#080d0a" />
      <directionalLight
        position={[8, 15, 5]}
        intensity={1.2}
        color="#a4d65e"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-6, 8, -4]} intensity={0.4} color="#456b4a" />
      <pointLight position={[0, 6, 0]} intensity={0.8} color="#a4d65e" distance={15} decay={2} />
      <pointLight position={[-3, 3, 2]} intensity={0.3} color="#eaf2e8" distance={8} decay={2} />
      <pointLight position={[3, 4, -2]} intensity={0.3} color="#eaf2e8" distance={8} decay={2} />
    </>
  );
}
