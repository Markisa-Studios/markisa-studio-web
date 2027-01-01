import Link from "next/link";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/cards/card";
import { SectionLabel } from "@/components/ui/section";
import type { Article } from "@/types/content";

interface ArticleCardProps {
  article: Article;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const formattedDate = new Date(article.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Card className="group" variant="elevated">
      <CardContent className="pt-8 pb-6">
        <div className="flex items-center gap-3 mb-3">
          <SectionLabel>{article.category}</SectionLabel>
          <span className="text-xs text-muted">{formattedDate}</span>
        </div>
        <CardTitle className="mb-3">{article.title}</CardTitle>
        <CardDescription>{article.description}</CardDescription>
      </CardContent>
      <CardFooter>
        <Link
          href={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
        >
          Read article <span aria-hidden="true">→</span>
        </Link>
      </CardFooter>
    </Card>
  );
}
