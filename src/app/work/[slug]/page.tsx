import { notFound } from "next/navigation";
import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { projects } from "@/content/projects";

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project || !project.published) {
    notFound();
  }

  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Work</SectionLabel>
          <SectionHeading className="mb-4">{project.title}</SectionHeading>
          <p className="text-sm text-muted mb-6">{project.industry}</p>
          <p className="max-w-2xl text-muted leading-8">{project.summary}</p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="max-w-[760px] space-y-8">
            {project.challenge && (
              <div>
                <SectionLabel className="mb-2">Challenge</SectionLabel>
                <p className="text-muted leading-8">{project.challenge}</p>
              </div>
            )}
            {project.solution && (
              <div>
                <SectionLabel className="mb-2">Solution</SectionLabel>
                <p className="text-muted leading-8">{project.solution}</p>
              </div>
            )}
            {project.outcomes && (
              <div>
                <SectionLabel className="mb-2">Outcomes</SectionLabel>
                <p className="text-muted leading-8">{project.outcomes}</p>
              </div>
            )}
            <div>
              <SectionLabel className="mb-2">Technologies</SectionLabel>
              <p className="text-muted leading-8">{project.technologies.join(", ")}</p>
            </div>
            <div>
              <SectionLabel className="mb-2">Services</SectionLabel>
              <p className="text-muted leading-8">{project.services.join(", ")}</p>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
