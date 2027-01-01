import { Container, SectionLabel, SectionHeading } from "@/components/ui/section";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata = {
  title: "Contact",
  description: "Get in touch with Markisa Studio to discuss your project.",
};

export default function ContactPage() {
  return (
    <main className="flex flex-col">
      <section className="py-24 sm:py-32">
        <Container>
          <SectionLabel className="mb-4">Contact</SectionLabel>
          <SectionHeading className="mb-6">Start a conversation.</SectionHeading>
          <p className="max-w-2xl text-muted leading-8">
            Tell us about your project and we will get back to you.
          </p>
        </Container>
      </section>

      <section className="py-24 sm:py-32 border-t border-border/50">
        <Container>
          <div className="max-w-2xl">
            <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
