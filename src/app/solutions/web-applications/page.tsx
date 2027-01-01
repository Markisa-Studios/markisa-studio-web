import { ServiceDetailPage } from "@/components/sections/service-detail";
import { services } from "@/content/services";

const service = services.find((s) => s.slug === "web-applications")!;

export const metadata = {
  title: "Web Application Development",
  description: "Modern, performant web applications built with contemporary frameworks.",
};

export default function Page() {
  return (
    <ServiceDetailPage
      service={service}
      problem="Many businesses need web applications that go beyond static sites — interactive tools, portals and platforms that serve customers or internal teams."
      capabilities={[
        "Single-page applications",
        "Multi-tenant platforms",
        "Progressive web apps",
        "Responsive design",
        "Performance optimisation",
        "Accessibility compliance",
      ]}
      approach="We build with modern frameworks and a focus on usability, performance and maintainability. Every application is designed to scale with your business."
    />
  );
}
