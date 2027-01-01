import { ServiceDetailPage } from "@/components/sections/service-detail";
import { services } from "@/content/services";

const service = services.find((s) => s.slug === "ai-integration")!;

export const metadata = {
  title: "AI-powered Solutions",
  description: "Practical AI integration that solves real business problems.",
};

export default function Page() {
  return (
    <ServiceDetailPage
      service={service}
      problem="AI is often overhyped and underdelivered. Businesses need practical applications that solve real problems, not experiments."
      capabilities={[
        "Document processing and extraction",
        "Intelligent search",
        "Customer support assistants",
        "Data analysis and insights",
        "Content generation workflows",
        "AI-powered automation",
      ]}
      approach="We focus on AI applications that deliver measurable value. Every solution starts with a clear business problem and ends with a working, maintainable system."
    />
  );
}
