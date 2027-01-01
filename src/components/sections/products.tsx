"use client";

import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { products } from "@/content/products";
import { Badge } from "@/components/ui/badge";

export function Products() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-24 sm:py-32 border-t border-border/50">
      <div className="mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="mb-16">
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            · Products
          </p>
          <h2 className="max-w-3xl text-4xl font-medium tracking-[-0.05em] sm:text-5xl lg:text-6xl">
            Flagship digital experiences.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {products.map((product, i) => (
            <motion.div
              key={product.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              className="group relative overflow-hidden rounded-lg border border-border bg-surface p-8 transition-colors hover:border-accent/40"
            >
              <div className="mb-6 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                  {product.category}
                </p>
                <Badge variant="status">{product.status}</Badge>
              </div>

              <div
                aria-hidden="true"
                className="mb-8 h-56 rounded-lg bg-gradient-to-br from-accent/10 via-surface to-surface-elevated"
              />

              <h3 className="mb-3 font-space-grotesk text-2xl font-medium text-text">
                {product.name}
              </h3>
              <p className="text-sm leading-7 text-muted">{product.description}</p>

              <Link
                href={`/products/${product.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
              >
                View product <span aria-hidden="true">→</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
