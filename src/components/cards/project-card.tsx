import Link from "next/link";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/cards/card";
import { SectionLabel } from "@/components/ui/section";
import type { Project } from "@/types/content";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="group" variant="elevated">
      <CardContent className="pt-8 pb-6">
        <SectionLabel className="mb-3">{project.industry}</SectionLabel>
        <CardTitle className="mb-3">{project.title}</CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardContent>
      <CardFooter>
        <Link
          href={`/work/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
        >
          View case study <span aria-hidden="true">→</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
