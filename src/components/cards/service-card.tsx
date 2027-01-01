import Link from "next/link";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/cards/card";
import { SectionLabel } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import type { Service } from "@/types/content";

interface ServiceCardProps {
  service: Service;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Card className="group" variant="elevated">
      <CardContent className="pt-8 pb-6">
        <SectionLabel className="mb-4">{service.title}</SectionLabel>
        <CardTitle className="mb-3">{service.title}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Link
          href={service.link || `/solutions/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
        >
          Learn more <span aria-hidden="true">→</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
