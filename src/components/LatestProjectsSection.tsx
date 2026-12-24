"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

type Project = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  technologies: string[] | null;
  cover_image_url: string | null;
};

type LatestProjectsSectionProps = {
  projects: Project[];
};

export default function LatestProjectsSection({
  projects,
}: LatestProjectsSectionProps) {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const accent = isKernel ? "#00ff88" : "#7dd3fc";
  const accentSoft = isKernel
    ? "rgba(0, 255, 136, 0.14)"
    : "rgba(125, 211, 252, 0.14)";
  const glowColor = isKernel
    ? "rgba(0, 255, 136, 0.28)"
    : "rgba(125, 211, 252, 0.26)";

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative w-full bg-transparent py-28 px-6 text-[#f5f5f5]"
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
      >
        {/* Header + 3D Button */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-white">
              Latest Projects
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="slab-3d cursor-pointer group inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              borderRadius: "var(--radius-pill, 9999px)",
              background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(10, 10, 10, 0.92) 100%)`,
              color: "#ffffff",
              border: `1px solid ${accent}`,
              boxShadow: `0 10px 26px -10px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 0 rgba(0, 0, 0, 0.85)`,
            }}
          >
            <span>Go to Portfolio</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: accent }}
            />
          </Link>
        </div>

        {/* Latest Published Project Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => {
            const tag =
              project.technologies?.length
                ? project.technologies.join(" · ")
                : project.category || "Project";

            return (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="group relative overflow-hidden rounded-2xl bg-[#090909]/85 backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-1"
                style={{ borderColor: "rgba(255,255,255,0.1)" }}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                  {project.cover_image_url ? (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-neutral-500">
                      Project Preview
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <div>
                    <h3 className="text-base font-semibold text-white group-hover:opacity-95">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-neutral-400 mt-0.5">
                      {tag}
                    </p>
                  </div>

                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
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