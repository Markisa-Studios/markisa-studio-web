import { getAllInsights } from "@/lib/content";
import { projects } from "@/content/projects";

const baseUrl = "https://markisa.app";

export default function sitemap() {
  const insights = getAllInsights();
  const publishedProjects = projects.filter((p) => p.published);

  const staticRoutes = [
    "",
    "/solutions",
    "/solutions/custom-software",
    "/solutions/web-applications",
    "/solutions/automation",
    "/solutions/ai-integration",
    "/products",
    "/products/teruswash",
    "/work",
    "/studio",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const insightEntries = insights.map((insight) => ({
    url: `${baseUrl}/insights/${insight.slug}`,
    lastModified: new Date(insight.frontmatter.updatedAt),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const projectEntries = publishedProjects.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticEntries, ...insightEntries, ...projectEntries];
}
