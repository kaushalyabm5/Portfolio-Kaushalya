
"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderKanban } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  year: string;
  description: string;
  overview: string;
  image: string | null;
  technologies: string[];
  features: string[];
  liveUrl: string;
  githubUrl: string;
}

interface ProjectDetailsProps {
  project: Project;
}

export default function ProjectDetails({
  project,
}: ProjectDetailsProps) {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  return (
    <main
      className="relative min-h-screen px-6 pb-24 pt-36"
      style={{ color: "var(--text-primary)" }}
    >
      <div className="mx-auto max-w-6xl">

        {/* Back Navigation */}
        <Link
          href="/portfolio"
          className="mb-12 inline-flex items-center gap-2 text-sm transition-opacity hover:opacity-70"
          style={{ color: "var(--text-muted)" }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </Link>

        {/* Project Heading */}
        <div className="mb-12">
          <p
            className="mb-4 font-mono text-xs uppercase tracking-widest"
            style={{ color: "var(--accent)" }}
          >
            {project.category}
          </p>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
            {project.title}
            {isKernel && (
              <span style={{ color: "var(--accent)" }}>.</span>
            )}
          </h1>

          <p
            className="mt-5 max-w-2xl text-sm leading-8 sm:text-base"
            style={{ color: "var(--text-muted)" }}
          >
            {project.description}
          </p>
        </div>

        {/* Main Project Image */}
        <div
          className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border"
          style={{ borderColor: "var(--border-subtle)" }}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              unoptimized
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#17131f] to-[#08080c]">
              <FolderKanban
                size={60}
                strokeWidth={1}
                className="text-white/20"
              />
            </div>
          )}
        </div>

        {/* Project Information */}
        <div className="mt-16 grid gap-12 md:grid-cols-[1.5fr_1fr]">

          {/* Overview */}
          <div>
            <h2 className="text-2xl font-semibold">
              Project Overview
            </h2>

            <p
              className="mt-5 text-sm leading-8"
              style={{ color: "var(--text-muted)" }}
            >
              {project.overview}
            </p>

            <h2 className="mt-12 text-2xl font-semibold">
              Key Features
            </h2>

            {project.features.length > 0 ? (
              <ul className="mt-5 space-y-4">
                {project.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    <span style={{ color: "var(--accent)" }}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            ) : (
              <p
                className="mt-5 text-sm"
                style={{ color: "var(--text-muted)" }}
              >
                No features added yet.
              </p>
            )}
          </div>

          {/* Project Metadata */}
          <aside
            className="h-fit rounded-2xl border p-6"
            style={{
              backgroundColor: "var(--surface)",
              borderColor: "var(--border-subtle)",
            }}
          >
            <div
              className="border-b pb-5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Year
              </p>
              <p className="mt-2 text-sm">{project.year}</p>
            </div>

            <div
              className="border-b py-5"
              style={{ borderColor: "var(--border-subtle)" }}
            >
              <p className="text-xs" style={{ color: "var(--text-muted)" }}>
                Technologies
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border px-3 py-1.5 text-xs"
                    style={{
                      borderColor: "var(--border-subtle)",
                      color: "var(--text-primary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-sm font-medium"
                style={{ color: "var(--accent)" }}
              >
                View Live Project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center gap-2 text-sm font-medium"
                style={{ color: "var(--text-muted)" }}
              >
                View Source Code
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
