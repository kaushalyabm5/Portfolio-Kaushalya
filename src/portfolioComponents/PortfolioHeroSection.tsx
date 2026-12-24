
"use client";

import { useSystemMode } from "@/context/ModeContext";
import Hero3DCanvas from "@/components/Hero3DCanvas";
import Tilt3DSurface from "@/components/Tilt3DSurface";

type PortfolioStats = {
  projectsCompleted: number;
  clientsWorkedWith: number;
  technologiesUsed: number;
  countriesReached: number;
};

type PortfolioHeroSectionProps = {
  stats: PortfolioStats;
};

export default function PortfolioHeroSection({
  stats,
}: PortfolioHeroSectionProps) {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const PORTFOLIO_STATS = [
    {
      code: "01",
      label: "Projects Completed",
      value: stats.projectsCompleted,
      suffix: "+",
    },
    {
      code: "02",
      label: "Clients Worked With",
      value: stats.clientsWorkedWith,
      suffix: "+",
    },
    {
      code: "03",
      label: "Technologies Used",
      value: stats.technologiesUsed,
      suffix: "+",
    },
    {
  code: "04",
  label: "Countries Reached",
  value: stats.countriesReached,
  suffix: "+",
},
  ];

  return (
    <section
      className="relative w-full px-6 pt-36 pb-20 sm:pt-40 sm:pb-24"
      style={{
        backgroundColor: "transparent",
        color: "var(--text-primary)",
      }}
    >
      {/* Fixed Background - Same as Home */}
      <Hero3DCanvas mode={mode} />

      {/* Fixed Vignette Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.82)_100%)]"
      />

      {/* Portfolio Content */}
      <div className="relative z-10 mx-auto max-w-5xl">

        {/* Hero Heading */}
        <div className="flex flex-col items-center text-center">

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-semibold tracking-[-0.055em] leading-[1.05]">
            {isKernel ? (
              <>
                Portfolio
              </>
            ) : (
              "Portfolio."
            )}
          </h1>

          <p
            className="mt-6 max-w-2xl text-[.9rem] leading-[1.9]"
            style={{ color: "var(--text-muted)" }}
          >
            A collection of digital experiences, creative
            solutions, and systems built with purpose,
            precision, and attention to detail.
          </p>
        </div>

        {/* 3D Statistics Cards */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

          {PORTFOLIO_STATS.map((stat) => (
            <Tilt3DSurface
              key={stat.code}
              depth={24}
              className="slab-3d group relative min-h-[170px] p-6 flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1"
              style={{
                borderRadius: "var(--radius-card)",
              }}
            >
              {/* Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full blur-3xl opacity-[0.10] transition-opacity duration-500 group-hover:opacity-30"
                style={{
                  backgroundColor: "var(--accent)",
                }}
              />

              {/* Card Header */}
              <div className="relative flex items-center justify-between">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: "var(--accent)",
                    boxShadow: "0 0 10px var(--accent)",
                  }}
                />
              </div>

              {/* Exact Number */}
              <div
                className="relative mt-7 text-5xl sm:text-[3.5rem] font-semibold tracking-[-0.06em] tabular-nums"
                style={{
                  color: "var(--text-primary)",
                  transform: "translateZ(25px)",
                  textShadow: isKernel
                    ? "0 0 20px color-mix(in srgb, var(--accent) 20%, transparent)"
                    : "none",
                }}
              >
                {stat.value}
                <span style={{ color: "var(--accent)" }}>
                  {stat.suffix}
                </span>
              </div>

              {/* Card Footer */}
              <div
                className="relative mt-4 pt-3 border-t flex items-center justify-between gap-2"
                style={{
                  borderColor:
                    "color-mix(in srgb, var(--text-muted) 20%, transparent)",
                }}
              >
                <span
                  className="text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em]"
                  style={{ color: "var(--text-muted)" }}
                >
                  {stat.label}
                </span>
              </div>

            </Tilt3DSurface>
          ))}

        </div>

      </div>
    </section>
  );
}
