import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { ProjectCard } from "@/components/cards/project-card";
import { projects } from "@/content/projects";

export const metadata = {
  title: "Work",
  description: "Selected projects and case studies from Markisa Studio.",
};

export default function WorkPage() {
  const published = projects.filter((p) => p.published);

  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Work</SectionLabel>
          <SectionHeading className="mb-6">Selected work.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            A selection of projects and products we have built.
            Each represents real work for real clients or our own products.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {published.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
