import { ServiceDetailPage } from "@/components/sections/service-detail";
import { services } from "@/content/services";

const service = services.find((s) => s.slug === "automation")!;

export const metadata = {
  title: "Business Process Automation",
  description: "Streamline operations by automating repetitive tasks and connecting systems.",
};

export default function Page() {
  return (
    <ServiceDetailPage
      service={service}
      problem="Manual, repetitive processes waste time and introduce errors. Teams spend hours on tasks that could be automated."
      capabilities={[
        "Workflow automation",
        "System integration",
        "Data synchronisation",
        "Scheduled reporting",
        "Document processing",
        "Notification systems",
      ]}
      approach="We identify the highest-impact automation opportunities, then build reliable integrations that connect your existing tools into cohesive workflows."
    />
  );
}
