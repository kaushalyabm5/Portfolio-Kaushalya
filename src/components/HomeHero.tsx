
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.23-1.65-1.23-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.56 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.54.23 2.68.12 2.96.71.78 1.14 1.78 1.14 3 0 4.3-2.61 5.25-5.1 5.52.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  );
}

export default function HomeHero({ projects }: HomeHeroProps) {
  const { mode } = useSystemMode();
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
          Building Digital Systems.
        </h1>

        <p
          className="max-w-4xl text-sm sm:text-base md:text-[.9rem] leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          Modern web experiences crafted with spatial depth, clarity, and
          smooth motion.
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

          <a
            href="https://github.com/kaushalyabm5"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit my GitHub profile"
            className="cursor-pointer slab-3d inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium transition-all duration-300 hover:scale-[1.02] hover:brightness-110"
            style={{
              color: "var(--text-primary)",
              borderRadius: "var(--radius-pill)",
              border: "1px solid var(--border-subtle)",
            }}
          >
            <GitHubIcon />
            GitHub Profile
            <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
          </a>
        </div>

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

          <div
            ref={carouselRef}
            className="w-full min-w-0 flex gap-3.5 overflow-x-auto overflow-y-hidden overscroll-x-contain snap-x snap-mandatory scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4 xl:grid xl:grid-cols-3 xl:gap-3.5 xl:overflow-visible xl:pb-0 xl:snap-none"
          >
            {projects.map((project, index) => (
              <Tilt3DSurface
                key={project.id}
                depth={16}
                className="slab-3d p-4 w-[88%] shrink-0 snap-center sm:w-[48%] xl:w-auto xl:shrink"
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
