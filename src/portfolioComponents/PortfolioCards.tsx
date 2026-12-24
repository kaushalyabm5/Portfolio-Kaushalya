
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, FolderKanban } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

interface Project {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  technologies: string[] | null;
  cover_image_url: string | null;
}

interface PortfolioCardsProps {
  projects: Project[];
}

export default function PortfolioCards({
  projects,
}: PortfolioCardsProps) {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  return (
    <section
      id="all-projects"
      ref={sectionRef}
      className="relative w-full bg-transparent px-6 py-20 sm:py-24"
      style={{ color: "var(--text-primary)" }}
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => {
            const tag =
              project.technologies?.filter(Boolean).join(" · ") ||
              project.category ||
              "Web Development";

            return (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border-subtle)",
                  boxShadow: "var(--shadow-3d)",
                }}
              >
                {/* Project Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  {project.cover_image_url ? (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#17131f] to-[#08080c]">
                      <FolderKanban
                        size={42}
                        strokeWidth={1}
                        className="text-white/20"
                      />
                    </div>
                  )}

                  {/* Image Overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                  {/* Project Number */}
                  <span
                    className="absolute left-4 top-4 rounded-full border px-3 py-1 text-[10px] font-mono backdrop-blur-md"
                    style={{
                      color: accent,
                      borderColor: `${accent}50`,
                      backgroundColor: "rgba(0,0,0,0.55)",
                    }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  {/* Hover Indicator */}
                  <div
                    className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    style={{
                      color: accent,
                      borderColor: `${accent}70`,
                      backgroundColor: "rgba(0,0,0,0.65)",
                    }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>

                {/* Project Details */}
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3
                      className="truncate text-base font-semibold transition-colors duration-300"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="mt-1 truncate text-xs font-mono"
                      style={{ color: "var(--text-muted)" }}
                    >
                      {tag}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: accent }}
                  />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
