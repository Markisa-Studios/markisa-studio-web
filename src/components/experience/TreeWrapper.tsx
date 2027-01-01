"use client";

import dynamic from "next/dynamic";

const DigitalTreeExperience = dynamic(
  () => import("@/components/experience/DigitalTreeExperience"),
  { ssr: false }
);

export default function TreeWrapper() {
  return <DigitalTreeExperience />;
}
