"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";

export function Invitation() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 sm:py-32 border-t border-border/50">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            · The Invitation
          </p>
          <h2 className="mx-auto max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Have an idea worth building?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-muted leading-8">
            Let's turn your next challenge into something meaningful.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center justify-center rounded-lg bg-accent px-8 text-base font-semibold text-background transition-colors hover:bg-accent-hover"
            >
              Start a conversation <span aria-hidden="true" className="ml-3">↗</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function BrandedFooter() {
  return (
    <footer className="border-t border-border/50 py-12">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link
            href="/"
            className="text-space-grotesk text-xl font-medium tracking-tight text-text"
            aria-label="Markisa Studio home"
          >
            markisa<span className="text-accent">.</span>
          </Link>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            Software grown with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
