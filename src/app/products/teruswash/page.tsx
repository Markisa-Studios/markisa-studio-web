import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { products } from "@/content/products";

const product = products.find((p) => p.slug === "teruswash")!;

export const metadata = {
  title: "TerusWash",
  description: "A digital platform for modern car wash businesses, memberships and customer engagement.",
};

export default function TerusWashPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Products</SectionLabel>
          <div className="flex items-center gap-3 mb-4">
            <SectionHeading>{product.name}</SectionHeading>
            <Badge variant="status">{product.status}</Badge>
          </div>
          <p className="max-w-2xl text-muted leading-8">{product.description}</p>
          <div className="mt-8">
            <Button variant="primary" size="lg" asChild>
              <a href="mailto:hello@markisa.app">
                Discuss a project <span aria-hidden="true" className="ml-3">↗</span>
              </a>
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <SectionLabel className="mb-4">About</SectionLabel>
          <SectionHeading className="mb-6">About TerusWash</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            TerusWash is a digital platform designed for modern car wash businesses.
            It covers memberships, customer engagement and operational workflows.
            The product is currently in development.
          </p>
        </Container>
      </section>
    </main>
  );
}
