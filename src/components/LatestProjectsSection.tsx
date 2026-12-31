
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
  const carouselRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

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

  // Detect the currently visible project
  useEffect(() => {
    const container = carouselRef.current;
    if (!container || projects.length === 0) return;

    const updateActiveIndex = () => {
      const cards = Array.from(container.children) as HTMLElement[];

      if (!cards.length) return;

      const containerLeft = container.getBoundingClientRect().left;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards.forEach((card, index) => {
        const distance = Math.abs(
          card.getBoundingClientRect().left - containerLeft
        );

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    container.addEventListener("scroll", updateActiveIndex, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveIndex);
    updateActiveIndex();

    return () => {
      container.removeEventListener("scroll", updateActiveIndex);
      window.removeEventListener("resize", updateActiveIndex);
    };
  }, [projects.length]);

  // Navigate to a selected project
  const goToProject = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;

    const card = container.children[index] as HTMLElement | undefined;
    if (!card) return;

    container.scrollTo({
      left: card.offsetLeft - container.offsetLeft,
      behavior: "smooth",
    });

    setActiveIndex(index);
  };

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
      className="relative w-full overflow-x-clip bg-transparent px-6 py-28 text-[#f5f5f5]"
    >
      <div
        className={`mx-auto w-full max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <h2 className="text-3xl font-normal tracking-tight text-white sm:text-4xl">
              Latest Projects
            </h2>
          </div>

          <Link
            href="/portfolio"
            className="slab-3d group inline-flex cursor-pointer items-center justify-center gap-2 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              borderRadius: "var(--radius-pill, 9999px)",
              background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(10, 10, 10, 0.92) 100%)`,
              color: "#ffffff",
              border: `1px solid ${accent}`,
              boxShadow: `0 10px 26px -10px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 0 rgba(0, 0, 0, 0.85)`,
            }}
          >
            <span>View All Projects</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: accent }}
            />
          </Link>
        </div>

        {/* Projects Carousel */}
        <div
          ref={carouselRef}
          className="
            flex w-full min-w-0 gap-4
            overflow-x-auto overflow-y-hidden
            overscroll-x-contain
            snap-x snap-mandatory scroll-smooth
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden
            sm:gap-5
            lg:grid lg:grid-cols-3
            lg:overflow-visible
            lg:snap-none
          "
        >
          {projects.map((project) => {
            const tag = project.technologies?.length
              ? project.technologies.join(" · ")
              : project.category || "Project";

            return (
              <Link
                key={project.id}
                href={`/portfolio/${project.slug}`}
                className="
                  group relative block w-[88%] shrink-0
                  snap-start overflow-hidden
                  border border-white/10
                  bg-[#090909]/85 backdrop-blur-md
                  transition-all duration-300
                  hover:-translate-y-1
                  sm:w-[65%]
                  md:w-[48%]
                  lg:w-auto lg:shrink
                "
                style={{
                  borderRadius: isKernel
                    ? "8px"
                    : "var(--radius-card, 16px)",
                  borderColor: "rgba(255,255,255,0.1)",
                }}
              >
                {/* Project Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                  {project.cover_image_url ? (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-sm text-neutral-500">
                      Project Preview
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                </div>

                {/* Project Details */}
                <div className="flex items-center justify-between gap-3 p-4">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-semibold text-white group-hover:opacity-95">
                      {project.title}
                    </h3>

                    <p className="mt-0.5 line-clamp-1 text-xs font-mono text-neutral-400">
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

        {/* Pagination */}
        {projects.length > 1 && (
          <div className="mt-7 flex items-center justify-center gap-2 lg:hidden">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                onClick={() => goToProject(index)}
                aria-label={`Go to project ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className="flex h-6 items-center justify-center"
              >
                <span
                  className="block rounded-full transition-all duration-300"
                  style={{
                    width: activeIndex === index ? "24px" : "6px",
                    height: "6px",
                    background:
                      activeIndex === index
                        ? accent
                        : "rgba(255,255,255,0.25)",
                    boxShadow:
                      activeIndex === index
                        ? `0 0 10px ${glowColor}`
                        : "none",
                  }}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
