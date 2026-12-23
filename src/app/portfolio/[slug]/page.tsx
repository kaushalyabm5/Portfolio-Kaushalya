
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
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

  const project = PROJECTS.find(
    (item) => item.id === slug
  );

  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}
