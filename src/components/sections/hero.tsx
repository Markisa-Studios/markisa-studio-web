"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const reduceMotion = useReducedMotion();
  const fade = { initial: { opacity: 0 }, animate: { opacity: 1 } };
  const stagger = { initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 } };
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden py-24 sm:py-32">
      {/* Cinematic background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 60% 20%, rgba(164,214,94,0.12) 0%, transparent 50%), radial-gradient(ellipse at 30% 80%, rgba(69,107,74,0.18) 0%, transparent 55%), radial-gradient(ellipse at 80% 60%, rgba(164,214,94,0.06) 0%, transparent 40%)",
        }}
      />

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(8,13,10,0.7) 100%)",
        }}
      />

      {/* Grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(164,214,94,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(164,214,94,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: -10 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
          className="mb-10 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.25em] text-accent"
        >
          <span className="h-px w-8 bg-accent" />
          <span>Software grown with care.</span>
        </motion.div>

        <h1 className="max-w-5xl text-6xl font-medium leading-[0.9] tracking-[-0.06em] sm:text-8xl lg:text-[9rem] xl:text-[10rem]">
          <motion.span
            className="block"
            initial={reduceMotion ? false : stagger.initial}
            animate={reduceMotion ? undefined : stagger.animate}
            transition={{ duration: 1, ease, delay: 0.1 }}
          >
            Ideas
          </motion.span>
          <motion.span
            className="block"
            initial={reduceMotion ? false : stagger.initial}
            animate={reduceMotion ? undefined : stagger.animate}
            transition={{ duration: 1, ease, delay: 0.2 }}
          >
            become
          </motion.span>
          <motion.span
            className="block text-accent"
            initial={reduceMotion ? false : stagger.initial}
            animate={reduceMotion ? undefined : stagger.animate}
            transition={{ duration: 1, ease, delay: 0.3 }}
          >
            something real.
          </motion.span>
        </h1>

        <motion.p
          className="mt-10 max-w-xl text-lg leading-8 text-muted sm:text-xl"
          initial={reduceMotion ? false : fade.initial}
          animate={reduceMotion ? undefined : fade.animate}
          transition={{ duration: 0.8, ease, delay: 0.5 }}
        >
          We build thoughtful software for businesses and create digital products of our own.
        </motion.p>

        <motion.div
          className="mt-12 flex flex-wrap gap-4"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={reduceMotion ? undefined : { opacity: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.65 }}
        >
          <Button variant="primary" size="lg" asChild>
            <a href="mailto:hello@markisa.app">
              Discuss a project <span aria-hidden="true" className="ml-3">↗</span>
            </a>
          </Button>
          <Button variant="secondary" size="lg" asChild>
            <Link href="/work">
              Explore our work
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* Bottom fade line */}
      <motion.div
        aria-hidden="true"
        initial={reduceMotion ? false : { opacity: 0, scaleX: 0 }}
        animate={reduceMotion ? undefined : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.2, ease, delay: 0.8 }}
        className="relative mx-auto mt-20 max-w-[1240px] px-6 sm:px-10 lg:px-12 origin-left"
      >
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, rgba(164,214,94,0.6), rgba(164,214,94,0.1) 60%, transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
