import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { getInsightBySlug, getAllInsights } from "@/lib/content";

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = getInsightBySlug(slug);

  if (!insight || !insight.frontmatter.published) {
    notFound();
  }

  const { frontmatter, content } = insight;

  const formattedDate = new Date(frontmatter.publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <div className="max-w-[760px]">
            <SectionLabel className="mb-4">{frontmatter.category}</SectionLabel>
            <SectionHeading className="mb-4">{frontmatter.title}</SectionHeading>
            <p className="text-sm text-muted mb-6">
              {frontmatter.author} · {formattedDate} · {frontmatter.readingTime} min read
            </p>
            <p className="text-muted leading-8">{frontmatter.description}</p>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="max-w-[760px] prose prose-invert prose-headings:font-space-grotesk prose-p:text-muted prose-p:leading-8">
            <MDXRemote source={content} />
          </div>
        </Container>
      </section>
    </main>
  );
}
