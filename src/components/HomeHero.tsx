
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";
import Hero3DCanvas from "@/components/Hero3DCanvas";
import Tilt3DSurface from "@/components/Tilt3DSurface";

type Project = {
  id: string;
  title: string;
  slug: string;
  short_description: string | null;
  category: string | null;
};

type HomeHeroProps = {
  projects: Project[];
};

export default function HomeHero({ projects }: HomeHeroProps) {
  const { mode, setInspectorOpen } = useSystemMode();
  const isKernel = mode === "kernel";

  const carouselRef = useRef<HTMLDivElement>(null);

  return (
    <section
      className="relative lg:min-h-screen w-full overflow-x-clip px-6 pt-28 pb-16 flex items-center justify-center"
      style={{
        backgroundColor: "transparent",
        color: "var(--text-primary)",
      }}
    >
      <Hero3DCanvas mode={mode} />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.82)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl w-full min-w-0 flex flex-col items-center text-center space-y-8 [perspective:1400px]">
        <h1 className="text-4xl sm:text-6xl md:text-[3.8rem] font-semibold tracking-tight leading-[1.04]">
          {isKernel ? "Building Digital Systems." : "Building Digital Systems."}
        </h1>

        <p
          className="max-w-4xl text-sm sm:text-base md:text-[.9rem] leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {isKernel
            ? "Modern web experiences crafted with spatial depth, clarity, and smooth motion."
            : "Modern web experiences crafted with spatial depth, clarity, and smooth motion."}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/portfolio"
            className="cursor-pointer inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold transition-transform hover:scale-[1.02]"
            style={{
              backgroundColor: "var(--accent)",
              color: "var(--accent-contrast)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            View Portfolio
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setInspectorOpen(true)}
            className="cursor-pointer slab-3d inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium transition-transform hover:scale-[1.02]"
            style={{
              color: "var(--text-primary)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <Terminal className="h-4 w-4" style={{ color: "var(--accent)" }} />
            Command Menu
          </button>
        </div>

        {/* Latest Projects */}
        <div className="w-full max-w-3xl min-w-0 pt-4 text-left space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2
              className="text-xs font-medium uppercase tracking-[0.18em]"
              style={{ color: "var(--text-muted)" }}
            >
              Latest Projects
            </h2>

            <Link
              href="/portfolio"
              className="cursor-pointer text-xs transition-opacity hover:opacity-80"
              style={{ color: "var(--accent)" }}
            >
              All works →
            </Link>
          </div>

          {/* Touch Swipe Carousel */}
          <div
            ref={carouselRef}
            className="
              w-full min-w-0
              flex gap-3.5
              overflow-x-auto overflow-y-hidden
              overscroll-x-contain
              snap-x snap-mandatory
              scroll-smooth
              pb-2
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:gap-4
              xl:grid xl:grid-cols-3 xl:gap-3.5
              xl:overflow-visible xl:pb-0
              xl:snap-none
            "
          >
            {projects.map((project, index) => (
              <Tilt3DSurface
                key={project.id}
                depth={16}
                className="
                  slab-3d p-4
                  w-[88%] shrink-0 snap-center
                  sm:w-[48%]
                  xl:w-auto xl:shrink
                "
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <Link
                  href={`/portfolio/${project.slug}`}
                  className="cursor-pointer block space-y-1.5"
                >
                  <div
                    className="text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="text-sm font-semibold text-white">
                    {project.title}
                  </div>

                  <p
                    className="text-xs leading-snug"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.short_description ||
                      project.category ||
                      "Selected project"}
                  </p>
                </Link>
              </Tilt3DSurface>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
