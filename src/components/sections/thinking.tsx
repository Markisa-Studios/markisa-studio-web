"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { articles } from "@/content/articles";

export function Thinking() {
  const reduceMotion = useReducedMotion();

  const published = articles.filter((a) => a.published).slice(0, 3);

  return (
    <section className="py-24 sm:py-32 border-t border-border/50">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="mb-16">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            · The Thinking
          </p>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Ideas worth sharing.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {published.map((article, i) => (
            <motion.div
              key={article.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              className="group"
            >
              <Link href={`/insights/${article.slug}`} className="block">
                <div className="mb-3 flex items-center gap-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                    {article.category}
                  </span>
                  <span className="text-xs text-muted">{article.readingTime} min</span>
                </div>
                <h3 className="mb-2 font-space-grotesk text-lg font-medium text-text transition-colors group-hover:text-accent">
                  {article.title}
                </h3>
                <p className="text-sm leading-7 text-muted">{article.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
          >
            All insights <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
