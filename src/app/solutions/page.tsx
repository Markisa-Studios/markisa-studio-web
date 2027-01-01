import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/cards/service-card";
import { services } from "@/content/services";

export const metadata = {
  title: "Solutions",
  description: "Software solutions for businesses — custom software, web applications, automation and AI-powered solutions.",
};

export default function SolutionsPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Solutions</SectionLabel>
          <SectionHeading className="mb-6">Software solutions for your business.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            We partner with businesses to design and build software that solves real problems.
            From custom applications to automation and AI integration, we deliver solutions that last.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionHeading className="mb-6">Have a project in mind?</SectionHeading>
          <p className="max-w-xl text-muted leading-8 mb-8">
            Let's discuss how we can help.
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
