import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/cards/product-card";
import { products } from "@/content/products";

export const metadata = {
  title: "Products",
  description: "Proprietary digital products built and owned by Markisa Studio.",
};

export default function ProductsPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Products</SectionLabel>
          <SectionHeading className="mb-6">Products we build and own.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            Alongside client work, we develop and grow proprietary digital products.
            These are real products solving real problems.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
