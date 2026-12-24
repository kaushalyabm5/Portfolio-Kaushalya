
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ProjectDetails from "@/portfolioComponents/ProjectDetails";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const supabase = await createClient();

  const { data: project, error } = await supabase
    .from("projects")
    .select(
      `
        id,
        title,
        slug,
        category,
        project_year,
        short_description,
        description,
        cover_image_url,
        technologies,
        features,
        live_url,
        github_url
      `
    )
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Project details fetch error:", error);
  }

  if (!project) {
    notFound();
  }

  return (
    <ProjectDetails
      project={{
        id: project.id,
        title: project.title,
        slug: project.slug,
        category: project.category || "Web Development",
        year: project.project_year?.toString() || "—",
        description:
          project.short_description || "No project description available.",
        overview:
          project.description || "Project overview coming soon.",
        image: project.cover_image_url,
        technologies: Array.isArray(project.technologies)
          ? project.technologies
          : [],
        features: Array.isArray(project.features)
          ? project.features
          : [],
        liveUrl: project.live_url || "",
        githubUrl: project.github_url || "",
      }}
    />
  );
}
