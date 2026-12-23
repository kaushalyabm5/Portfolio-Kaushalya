"use client";

import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";
import Hero3DCanvas from "@/components/Hero3DCanvas";
import Tilt3DSurface from "@/components/Tilt3DSurface";

const LATEST_PROJECTS = [
  {
    code: "01",
    name: "Alfred AI",
    summary: "Productivity & reflection web app",
  },
  {
    code: "02",
    name: "Avenor Concierge",
    summary: "Luxury chauffeur & booking UI",
  },
  {
    code: "03",
    name: "Vivid.Co",
    summary: "Editorial salon commerce platform",
  },
];

export default function HomeHero() {
  const { mode, setInspectorOpen } = useSystemMode();
  const isKernel = mode === "kernel";

  return (
    <section
      className="isolate relative min-h-screen w-full overflow-hidden px-6 pt-28 pb-16 flex items-center justify-center [perspective:1400px]"
      style={{
        backgroundColor: "var(--bg)",
        color: "var(--text-primary)",
      }}
    >
      <Hero3DCanvas mode={mode} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.82)_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl w-full flex flex-col items-center text-center space-y-8">
        <h1 className="text-4xl sm:text-6xl md:text-[3.8rem] font-semibold tracking-tight leading-[1.04]">
          {isKernel ? "Building Digital Systems." : "Building Digital Systems."}
        </h1>

        <p
          className="max-w-xl text-sm sm:text-base md:text-[.9rem] leading-relaxed"
          style={{ color: "var(--text-muted)" }}
        >
          {isKernel
            ? "Deterministic frontend architecture with low-latency motion and 3D depth."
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

        <div className="w-full max-w-3xl pt-4 text-left space-y-3">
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

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {LATEST_PROJECTS.map((project) => (
              <Tilt3DSurface
                key={project.code}
                depth={16}
                className="slab-3d p-4"
                style={{ borderRadius: "var(--radius-card)" }}
              >
                <Link
                  href="/portfolio"
                  className="cursor-pointer block space-y-1.5"
                >
                  <div
                    className="text-[11px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {project.code}
                  </div>
                  <div className="text-sm font-semibold text-white">
                    {project.name}
                  </div>
                  <p
                    className="text-xs leading-snug"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.summary}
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