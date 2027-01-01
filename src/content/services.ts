import type { Service } from "@/types/content";

export const services: Service[] = [
  {
    slug: "custom-software",
    title: "Custom Software Development",
    description:
      "We design and build bespoke software tailored to your business processes, from internal tools to customer-facing platforms.",
    longDescription:
      "Every business has unique workflows. We build software that fits yours precisely, rather than forcing you to adapt to off-the-shelf tools.",
    link: "/solutions/custom-software",
  },
  {
    slug: "web-applications",
    title: "Web Application Development",
    description:
      "Modern, performant web applications built with contemporary frameworks and a focus on usability and maintainability.",
    longDescription:
      "From single-page applications to complex multi-tenant platforms, we build web apps that scale with your business.",
    link: "/solutions/web-applications",
  },
  {
    slug: "automation",
    title: "Automation & Integration",
    description:
      "Streamline operations by automating repetitive tasks and connecting disparate systems into cohesive workflows.",
    longDescription:
      "We help businesses eliminate manual work by automating processes and integrating the tools they already use.",
    link: "/solutions/automation",
  },
  {
    slug: "ai-integration",
    title: "AI-powered Solutions",
    description:
      "Practical AI integration that solves real business problems, from document processing to intelligent assistants.",
    longDescription:
      "We focus on AI applications that deliver measurable value rather than chasing trends.",
    link: "/solutions/ai-integration",
  },
];
