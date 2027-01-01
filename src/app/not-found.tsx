import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[60vh] py-24">
      <Container>
        <div className="text-center">
          <SectionLabel className="mb-4">404</SectionLabel>
          <SectionHeading className="mb-6">Page not found.</SectionHeading>
          <p className="max-w-md mx-auto text-muted leading-8 mb-8">
            The page you are looking for does not exist or has been moved.
          </p>
          <Button variant="primary" size="lg" asChild>
            <a href="/">Go home</a>
          </Button>
        </div>
      </Container>
    </main>
  );
}
