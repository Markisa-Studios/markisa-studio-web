"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { projects } from "@/content/projects";

export function Work() {
  const reduceMotion = useReducedMotion();

  const published = projects.filter((p) => p.published);

  return (
    <section className="py-24 sm:py-32 border-t border-border/50">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="mb-16">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            · Work
          </p>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Selected work.
          </h2>
        </div>

        <div className="space-y-16">
          {published.map((project, i) => (
            <motion.div
              key={project.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              className={`group flex flex-col gap-8 lg:flex-row lg:items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className={`lg:w-1/2 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div
                  aria-hidden="true"
                  className="h-64 rounded-lg bg-gradient-to-br from-accent/10 via-surface to-surface-elevated"
                />
              </div>
              <div className={`lg:w-1/2 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                  {project.industry}
                </p>
                <h3 className="mb-3 font-space-grotesk text-2xl font-medium text-text">
                  {project.title}
                </h3>
                <p className="mb-4 text-sm leading-7 text-muted">{project.summary}</p>
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-md border border-border px-2 py-1 font-mono text-[10px] text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
                >
                  View case study <span aria-hidden="true">→</span>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
