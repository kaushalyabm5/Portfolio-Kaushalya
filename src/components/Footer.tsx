
"use client";

import Link from "next/link";
import { useSystemMode } from "@/context/ModeContext";
import { Mail, ArrowUpRight } from "lucide-react";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.58 0 .24 5.34.24 11.89c0 2.1.55 4.15 1.59 5.97L.14 24l6.29-1.65a11.9 11.9 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.8 11.8 0 0 0-3.5-8.43ZM12.13 21.8a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.73.98.99-3.64-.23-.37a9.9 9.9 0 1 1 8.38 4.62Zm5.44-7.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.21 5.1 4.5.71.3 1.27.48 1.7.61.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}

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

          {/* Contact Details */}
          <div>
            <p
              className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]"
              style={{ color: accent }}
            >
              Contact
            </p>

            <div className="flex flex-col items-start gap-4">

              {/* WhatsApp */}
              <a
                href="https://wa.me/94728779773"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Contact me on WhatsApp"
                className="group flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-white"
              >
                <span style={{ color: accent }}>
                  <WhatsAppIcon />
                </span>

                <span>+94 72 877 9773</span>

                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>

              {/* Email */}
              <a
                href="mailto:udayashansmk.22@uom.lk"
                className="group flex items-center gap-3 text-sm text-neutral-300 transition-colors hover:text-white"
              >
                <Mail
                  className="h-4 w-4"
                  style={{ color: accent }}
                />

                <span>udayashansmk.22@uom.lk</span>

                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>

            </div>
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
