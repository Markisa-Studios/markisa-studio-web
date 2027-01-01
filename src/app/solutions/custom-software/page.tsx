import { ServiceDetailPage } from "@/components/sections/service-detail";
import { services } from "@/content/services";

const service = services.find((s) => s.slug === "custom-software")!;

export const metadata = {
  title: "Custom Software Development",
  description: "Bespoke software tailored to your business processes.",
};

export default function Page() {
  return (
    <ServiceDetailPage
      service={service}
      problem="Off-the-shelf tools rarely fit the way your business actually works. Teams end up with workarounds, spreadsheets and manual processes that slow them down."
      capabilities={[
        "Internal tools and dashboards",
        "Customer-facing applications",
        "API design and development",
        "Database architecture",
        "Third-party integrations",
        "Ongoing maintenance and support",
      ]}
      approach="We start by understanding your workflows, then design and build software that fits your business precisely. We iterate in small increments and keep you involved throughout."
    />
  );
}
