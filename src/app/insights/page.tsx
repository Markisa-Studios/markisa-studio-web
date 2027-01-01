import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { ArticleCard } from "@/components/cards/article-card";
import { getAllInsights } from "@/lib/content";
import type { Article } from "@/types/content";

export const metadata = {
  title: "Insights",
  description: "Engineering and product insights from Markisa Studio.",
};

export default function InsightsPage() {
  const insights = getAllInsights();

  const articles: Article[] = insights.map((i) => ({
    slug: i.slug,
    title: i.frontmatter.title,
    description: i.frontmatter.description,
    category: i.frontmatter.category,
    author: i.frontmatter.author,
    publishedAt: i.frontmatter.publishedAt,
    updatedAt: i.frontmatter.updatedAt,
    published: i.frontmatter.published,
    readingTime: i.frontmatter.readingTime,
  }));

  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Insights</SectionLabel>
          <SectionHeading className="mb-6">Engineering and product insights.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            Thoughts on software engineering, product development and business technology.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
