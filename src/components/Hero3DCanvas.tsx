"use client";

import type { SystemMode } from "@/context/ModeContext";

interface Hero3DCanvasProps {
  mode: SystemMode;
}

export default function Hero3DCanvas({ mode }: Hero3DCanvasProps) {
  const isKernel = mode === "kernel";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle ambient glow orbs (CSS GPU-composited) */}
      <div
        className="hero-orb-a absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[680px] rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: isKernel
            ? "radial-gradient(circle, rgba(0,255,136,0.16) 0%, rgba(0,255,136,0) 70%)"
            : "radial-gradient(circle, rgba(125,211,252,0.16) 0%, rgba(125,211,252,0) 70%)",
        }}
      />

      <div
        className="hero-orb-b absolute bottom-[-140px] right-[10%] h-[320px] w-[460px] rounded-full blur-3xl transition-colors duration-700"
        style={{
          background: isKernel
            ? "radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0) 72%)"
            : "radial-gradient(circle, rgba(56,189,248,0.12) 0%, rgba(56,189,248,0) 72%)",
        }}
      />

      {/* Fine grid / scanline whisper */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: isKernel
            ? "linear-gradient(to right, rgba(0,255,136,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,255,136,0.45) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(148,163,184,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.35) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Minimal floating silver "K" mark (SVG + CSS drift) */}
      <div className="hero-k-float absolute inset-0 flex items-center justify-center opacity-[0.09]">
        <svg
          viewBox="0 0 200 220"
          className="h-[340px] w-[320px] sm:h-[420px] sm:w-[390px]"
          fill="none"
        >
          <path
            d="M34 24H74V104L142 24H186L114 106L188 196H140L74 116V196H34V24Z"
            stroke={isKernel ? "rgba(0,255,136,0.55)" : "rgba(226,232,240,0.65)"}
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <style jsx>{`
        .hero-orb-a {
          animation: heroFloatA 11s ease-in-out infinite;
        }
        .hero-orb-b {
          animation: heroFloatB 14s ease-in-out infinite;
        }
        .hero-k-float {
          animation: heroDrift 8s ease-in-out infinite;
        }
        @keyframes heroFloatA {
          0%, 100% {
            transform: translate3d(-50%, 0px, 0) scale(1);
          }
          50% {
            transform: translate3d(-48%, 22px, 0) scale(1.06);
          }
        }
        @keyframes heroFloatB {
          0%, 100% {
            transform: translate3d(0px, 0px, 0) scale(1);
          }
          50% {
            transform: translate3d(-24px, -18px, 0) scale(1.05);
          }
        }
        @keyframes heroDrift {
          0%, 100% {
            transform: translate3d(0px, 0px, 0);
          }
          50% {
            transform: translate3d(0px, -10px, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-orb-a,
          .hero-orb-b,
          .hero-k-float {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}