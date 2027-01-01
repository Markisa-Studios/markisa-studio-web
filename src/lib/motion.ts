import { type Transition } from "motion/react";

export function useMotionTransition(overrides?: Transition): Transition {
  return {
    duration: 0.6,
    ease: [0.22, 1, 0.36, 1],
    ...overrides,
  };
}
