"use client";

import { motion, useReducedMotion } from "motion/react";

const pillars = [
  { title: "Business needs", description: "We start with your goals, constraints and real-world problems." },
  { title: "Product thinking", description: "We design experiences that fit how people actually work." },
  { title: "Software engineering", description: "We build reliable, maintainable systems with care." },
  { title: "Meaningful outcomes", description: "We measure success by the value it creates for your business." },
];

export function Philosophy() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative py-32 sm:py-40 border-t border-border/50 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(164,214,94,0.06) 0%, transparent 50%)",
        }}
      />

      <div className="relative mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="mb-20 max-w-4xl">
          <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
            · The Philosophy
          </p>
          <h2 className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-7xl leading-[0.95]">
            Good software connects the way your business thinks with how it works.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="group relative border-l border-border/50 pl-6"
            >
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                0{i + 1}
              </div>
              <h3 className="mb-3 font-space-grotesk text-2xl font-medium text-text">
                {pillar.title}
              </h3>
              <p className="text-sm leading-7 text-muted">{pillar.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
