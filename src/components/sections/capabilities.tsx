"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { services } from "@/content/services";

export function Capabilities() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 sm:py-32 border-t border-border/50">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="mb-16">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            · Capabilities
          </p>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Four ways we build.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            return (
              <motion.a
                key={service.slug}
                href={service.link || `/solutions/${service.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-surface p-8 transition-colors hover:border-accent/40"
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              >
                <div className="flex items-start justify-between">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                    0{i + 1}
                  </p>
                  <span className="text-accent transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>

                <div className="mt-16">
                  <h3 className="mb-3 font-space-grotesk text-2xl font-medium text-text">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-7 text-muted">{service.description}</p>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-accent/5 blur-2xl transition-opacity duration-500 group-hover:bg-accent/10"
                />
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
