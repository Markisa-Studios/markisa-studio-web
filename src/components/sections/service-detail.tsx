import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/cards/card";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/types/content";

interface ServiceDetailProps {
  service: Service;
  problem: string;
  capabilities: string[];
  approach: string;
}

export function ServiceDetailPage({ service, problem, capabilities, approach }: ServiceDetailProps) {
  return (
    <main className="flex flex-col">
      {/* Hero */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Solutions</SectionLabel>
          <SectionHeading className="mb-6">{service.title}</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">{service.description}</p>
        </Container>
      </section>

      {/* Business problem */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">The problem</SectionLabel>
          <SectionHeading className="mb-6">Business problem</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">{problem}</p>
        </Container>
      </section>

      {/* What we build */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">What we build</SectionLabel>
          <SectionHeading className="mb-6">What we build</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">{service.longDescription}</p>
        </Container>
      </section>

      {/* Capabilities */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">Capabilities</SectionLabel>
          <SectionHeading className="mb-10">Capabilities</SectionHeading>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {capabilities.map((cap) => (
              <Card key={cap} variant="elevated">
                <CardContent className="pt-6 pb-6">
                  <p className="text-sm text-text">{cap}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Our approach */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">Approach</SectionLabel>
          <SectionHeading className="mb-6">Our approach</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">{approach}</p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">FAQ</SectionLabel>
          <SectionHeading className="mb-10">Frequently asked questions</SectionHeading>
          <div className="max-w-2xl space-y-6">
            <div>
              <h3 className="font-space-grotesk text-lg font-medium text-text mb-2">How long does a typical project take?</h3>
              <p className="text-sm text-muted leading-7">Timelines vary based on scope. We provide a clear estimate after an initial discovery conversation.</p>
            </div>
            <div>
              <h3 className="font-space-grotesk text-lg font-medium text-text mb-2">Do you work with existing systems?</h3>
              <p className="text-sm text-muted leading-7">Yes. We integrate with and extend existing systems where appropriate.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionHeading className="mb-6">Ready to start?</SectionHeading>
          <p className="max-w-xl text-muted leading-8 mb-8">
            Let's discuss your project.
          </p>
          <Button variant="primary" size="lg" asChild>
            <a href="mailto:hello@markisa.app">
              Discuss a project <span aria-hidden="true" className="ml-3">↗</span>
            </a>
          </Button>
        </Container>
      </section>
    </main>
  );
}
