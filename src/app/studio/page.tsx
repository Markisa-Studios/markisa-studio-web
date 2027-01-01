import { siteConfig } from "@/config/site";
import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";

export const metadata = {
  title: "Studio",
  description: "About Markisa Studio — an independent software and product studio.",
};

export default function StudioPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Studio</SectionLabel>
          <SectionHeading className="mb-6">A small studio. A thoughtful approach.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            Markisa Studio is an independent software and product studio that partners
            with businesses to build thoughtful digital solutions while developing and
            growing products of its own.
          </p>
          <p className="mt-8 text-xs text-muted">
            {`Registered company number: SSM ${siteConfig.registration.ssm} (${siteConfig.registration.oldNumber})`}
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">What we believe</SectionLabel>
          <SectionHeading className="mb-6">Our philosophy</SectionHeading>
          <div className="max-w-2xl space-y-6">
            <p className="text-muted leading-8">
              Good software starts with understanding. We believe meaningful software
              begins with understanding people, processes and business problems.
            </p>
            <p className="text-muted leading-8">
              We focus on usefulness, maintainability and long-term value rather than
              short-term novelty. Every line of code should serve a purpose.
            </p>
            <p className="text-muted leading-8">
              We are a small studio by choice. That means direct communication,
              focused attention and genuine care for every project.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">Engineering</SectionLabel>
          <SectionHeading className="mb-6">Our engineering approach</SectionHeading>
          <div className="max-w-2xl space-y-6">
            <p className="text-muted leading-8">
              We build with modern, proven technologies. We prefer simplicity over
              complexity and maintainability over cleverness.
            </p>
            <p className="text-muted leading-8">
              We iterate in small increments, keep feedback loops short and involve
              clients throughout the process.
            </p>
            <p className="text-muted leading-8">
              Quality is not a phase — it is a habit. We write tests, review code
              and deploy with confidence.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
