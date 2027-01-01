import Link from "next/link";
import { Card, CardContent, CardTitle, CardDescription, CardFooter } from "@/components/cards/card";
import { SectionLabel } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/types/content";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const statusColors: Record<string, string> = {
    live: "bg-accent/10 text-accent border-accent/30",
    development: "bg-surface text-text border-border",
    "coming-soon": "bg-surface text-muted border-border",
  };

  return (
    <Card className="group" variant="elevated">
      <CardContent className="pt-8 pb-6">
        <SectionLabel className="mb-3">{product.category}</SectionLabel>
        <Badge className="mb-4" variant="status">
          {product.status}
        </Badge>
        <CardTitle className="mb-3">{product.name}</CardTitle>
        <CardDescription>{product.description}</CardDescription>
      </CardContent>
      {product.websiteUrl && (
        <CardFooter>
          <Link
            href={product.websiteUrl}
            className="inline-flex items-center gap-1.5 text-accent font-medium hover:text-accent-hover"
          >
            Visit product <span aria-hidden="true">→</span>
          </Link>
        </CardFooter>
      )}
    </Card>
  );
}
