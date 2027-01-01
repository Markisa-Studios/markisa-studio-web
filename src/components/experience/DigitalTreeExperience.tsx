"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "motion/react";

const TreeScene = dynamic(() => import("./TreeScene"), {
  ssr: false,
  loading: () => null,
});

export default function DigitalTreeExperience() {
  const [mounted, setMounted] = React.useState(false);
  const reduceMotion = useReducedMotion();
  const isMobile = React.useMemo(() => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < 768;
  }, []);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || reduceMotion || isMobile) {
    return null;
  }

  return <TreeScene />;
}
