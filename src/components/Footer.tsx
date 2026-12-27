
"use client";

import Link from "next/link";
import { useSystemMode } from "@/context/ModeContext";

export default function Footer() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";
  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  return (
    <footer className="relative w-full overflow-hidden bg-transparent text-white">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 sm:px-10 sm:pt-20 lg:px-16">
        <div className="flex flex-col justify-between gap-12 md:flex-row md:items-start">
          {/* Name and Description */}
          <div className="max-w-md">
            <h3 className="text-2xl font-semibold tracking-tight">
              Kaushalya
              <span style={{ color: accent }}>.</span>
            </h3>

            <p className="mt-4 max-w-sm text-sm leading-7 text-neutral-400">
              Building modern digital experiences through clean design,
              thoughtful development, and creative technology.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:pr-10">
            <p
              className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]"
              style={{ color: accent }}
            >
              Navigation
            </p>

            <nav className="flex flex-col items-start gap-4">
              <Link
                href="/"
                className="text-sm text-neutral-300 transition-colors hover:text-white"
              >
                Home
              </Link>

              <Link
                href="/portfolio"
                className="text-sm text-neutral-300 transition-colors hover:text-white"
              >
                Portfolio
              </Link>
            </nav>
          </div>
        </div>
      </div>

      {/* Copyright and Credits */}
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-6 text-center sm:flex-row sm:px-10 sm:text-left lg:px-16">
        <p className="text-[11px] text-neutral-500">
          © {new Date().getFullYear()} Kaushalya. All rights reserved.
        </p>

        <p className="text-[11px] text-neutral-500">
          Designed & Developed by{" "}
          <span className="font-medium text-neutral-300">Kaushalya</span>
          <span style={{ color: accent }}>.</span>
        </p>
      </div>

      {/* Full Width Name at Bottom */}
      <div className="relative left-1/2 w-screen -translate-x-1/2">
        <svg
          viewBox="0 0 1000 220"
          preserveAspectRatio="none"
          className="block h-auto w-full"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="KAUSHALYA"
        >
          <text
            x="0"
            y="190"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontFamily={
              isKernel
                ? "var(--font-jetbrains-mono), monospace"
                : "Arial, Helvetica, sans-serif"
            }
            fontSize="190"
            fontWeight="600"
            fill={accent}
          >
            KAUSHALYA
          </text>
        </svg>
      </div>
    </footer>
  );
}
