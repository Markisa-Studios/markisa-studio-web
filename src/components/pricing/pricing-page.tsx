"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { pricingCategories, type Currency } from "@/content/pricing";

function formatPrice(amount: number, currency: Currency): string {
  if (currency === "MYR") {
    return `RM ${amount.toLocaleString("en-MY")}`;
  }
  return `$${amount.toLocaleString("en-US")}`;
}

export function PricingPage() {
  const [currency, setCurrency] = React.useState<Currency>("MYR");
  const reduceMotion = useReducedMotion();

  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="relative py-24 sm:py-32 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 60% 20%, rgba(164,214,94,0.10) 0%, transparent 50%)",
          }}
        />
        <Container>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
            · Pricing
          </p>
          <h1 className="max-w-4xl text-5xl font-medium leading-[0.95] tracking-[-0.06em] sm:text-7xl lg:text-8xl">
            Transparent pricing.<br />
            <span className="text-muted">Real scope.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            Starting prices for common project types. Every project is scoped individually.
          </p>

          {/* Currency switcher */}
          <div className="mt-10 flex items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted mr-2">
              Currency
            </span>
            {(["MYR", "USD"] as Currency[]).map((cur) => (
              <button
                key={cur}
                onClick={() => setCurrency(cur)}
                className={`rounded-md border px-4 py-2 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  currency === cur
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted hover:text-text"
                }`}
                aria-pressed={currency === cur}
              >
                {cur}
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-muted">
            MYR is the primary reference currency. USD prices are commercial price points.
          </p>
        </Container>
      </section>

      {/* Pricing categories */}
      {pricingCategories.map((category) => (
        <section key={category.id} className="py-24 sm:py-32 border-t border-border/50">
          <Container>
            <div className="mb-12">
              <SectionLabel className="mb-4">{category.name}</SectionLabel>
              <SectionHeading className="mb-4">{category.name}</SectionHeading>
              <p className="max-w-2xl text-muted leading-8">{category.description}</p>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
              {category.packages.map((pkg, i) => (
                <motion.div
                  key={pkg.id}
                  initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
                  className="group relative overflow-hidden rounded-lg border border-border bg-surface p-8 transition-colors hover:border-accent/30"
                >
                  <div className="mb-6 flex items-start justify-between">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary mb-2">
                        {pkg.tagline}
                      </p>
                      <h3 className="font-space-grotesk text-2xl font-medium text-text">
                        {pkg.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted mb-1">
                        {pkg.price[currency].label}
                      </p>
                      <p className="font-space-grotesk text-3xl font-medium text-accent">
                        {formatPrice(pkg.price[currency].amount, currency)}
                      </p>
                    </div>
                  </div>

                  <p className="mb-6 text-sm leading-7 text-muted">{pkg.description}</p>

                  <div className="mb-6">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                      Scope
                    </p>
                    <p className="text-sm text-text">{pkg.scope}</p>
                  </div>

                  <div className="mb-6">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                      Deliverables
                    </p>
                    <ul className="space-y-1">
                      {pkg.deliverables.map((d) => (
                        <li key={d} className="text-sm text-muted flex items-start gap-2">
                          <span className="text-accent mt-1">·</span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-6">
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                      Exclusions
                    </p>
                    <ul className="space-y-1">
                      {pkg.exclusions.map((e) => (
                        <li key={e} className="text-sm text-muted/70 flex items-start gap-2">
                          <span className="text-muted mt-1">—</span>
                          {e}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {pkg.addons.length > 0 && (
                    <div className="mb-6">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                        Optional add-ons
                      </p>
                      <ul className="space-y-1">
                        {pkg.addons.map((addon) => (
                          <li key={addon.name} className="flex items-center justify-between text-sm">
                            <span className="text-muted">{addon.name}</span>
                            <span className="font-mono text-xs text-text">
                              +{formatPrice(addon.price[currency], currency)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <Link
                    href={pkg.cta.href}
                    className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
                  >
                    {pkg.cta.label} <span aria-hidden="true">→</span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </Container>
        </section>
      ))}

      {/* Process */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">Process</SectionLabel>
          <SectionHeading className="mb-10">How we work.</SectionHeading>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "Enquiry", description: "You tell us about your project. We respond within one business day." },
              { title: "Discovery", description: "We discuss requirements, scope and timeline in detail." },
              { title: "Proposal", description: "We send a written proposal with scope, timeline and cost." },
              { title: "Build", description: "We build iteratively with regular updates and feedback." },
            ].map((step, i) => (
              <div key={step.title} className="border-l border-border/50 pl-6">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-secondary">
                  0{i + 1}
                </p>
                <h3 className="mb-2 font-space-grotesk text-xl font-medium text-text">
                  {step.title}
                </h3>
                <p className="text-sm leading-7 text-muted">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">FAQ</SectionLabel>
          <SectionHeading className="mb-10">Frequently asked questions.</SectionHeading>
          <div className="max-w-3xl space-y-8">
            {[
              {
                q: "What are the payment terms?",
                a: "We typically work with a 50% upfront deposit and 50% on completion. Larger projects may be split into milestones.",
              },
              {
                q: "Do you offer maintenance after launch?",
                a: "Yes. We offer ongoing maintenance and support packages. Details are discussed during the proposal phase.",
              },
              {
                q: "Who owns the code?",
                a: "You own the final deliverable. We retain the right to reuse general patterns and components.",
              },
              {
                q: "What about hosting?",
                a: "Hosting is not included in the base price. We can recommend providers and help with setup.",
              },
              {
                q: "How many revisions are included?",
                a: "Each package includes a defined number of revision rounds. Additional revisions can be quoted separately.",
              },
              {
                q: "Can I customise a package?",
                a: "Yes. Packages are starting points. We tailor scope and pricing to your specific needs.",
              },
            ].map((faq) => (
              <div key={faq.q} className="border-l border-border/50 pl-6">
                <h3 className="mb-2 font-space-grotesk text-lg font-medium text-text">
                  {faq.q}
                </h3>
                <p className="text-sm leading-7 text-muted">{faq.a}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Custom project CTA */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="text-center">
            <SectionHeading className="mb-6">Need something custom?</SectionHeading>
            <p className="mx-auto max-w-xl text-muted leading-8 mb-8">
              For projects outside listed packages, let's discuss your specific requirements.
            </p>
            <Button variant="primary" size="lg" asChild>
              <Link href="/contact">
                Start a conversation <span aria-hidden="true" className="ml-3">↗</span>
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </main>
  );
}
