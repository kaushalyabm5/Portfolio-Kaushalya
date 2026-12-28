
"use client";

import { useEffect, useState } from "react";

export default function Loading() {
  const [mode, setMode] = useState<"ambient" | "kernel">("ambient");

  useEffect(() => {
    const updateMode = () => {
      const savedMode = localStorage.getItem("kaushalya-system-mode");

      setMode(
        savedMode === "kernel" ? "kernel" : "ambient"
      );
    };

    updateMode();

    const observer = new MutationObserver(updateMode);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mode"],
    });

    return () => observer.disconnect();
  }, []);

  const isKernel = mode === "kernel";
  const accent = isKernel ? "#00ff88" : "#7dd3fc";
  const glow = isKernel
    ? "rgba(0, 255, 136, 0.35)"
    : "rgba(125, 211, 252, 0.35)";

  return (
    <main
      className="fixed inset-0 z-[99999] flex min-h-screen w-full items-center justify-center overflow-hidden"
      style={{
        background: "#030303",
        ["--loader-accent" as string]: accent,
        ["--loader-glow" as string]: glow,
      }}
    >
      <style>{`
        .loading-title {
          color: var(--loader-accent);
          text-shadow:
            0 0 12px var(--loader-glow),
            0 0 30px var(--loader-glow);
          animation: title-appear 0.8s ease-out both;
        }

        .loading-subtitle {
          color: rgba(255,255,255,0.4);
          animation: subtitle-appear 1s ease-out both;
          animation-delay: 0.15s;
        }

        .loading-dot {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--loader-accent);
          box-shadow: 0 0 12px var(--loader-glow);
          animation: dot-pulse 1.2s ease-in-out infinite;
        }

        .loading-dot:nth-child(2) {
          animation-delay: 0.2s;
        }

        .loading-dot:nth-child(3) {
          animation-delay: 0.4s;
        }

        @keyframes title-appear {
          from {
            opacity: 0;
            transform: translateY(10px);
            filter: blur(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes subtitle-appear {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 0.65;
            transform: translateY(0);
          }
        }

        @keyframes dot-pulse {
          0%, 60%, 100% {
            opacity: 0.2;
            transform: translateY(0);
          }
          30% {
            opacity: 1;
            transform: translateY(-5px);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .loading-title,
          .loading-subtitle,
          .loading-dot {
            animation: none;
          }
        }
      `}</style>

      <div className="relative flex flex-col items-center">

        <h1 className="loading-title font-mono text-xl font-medium tracking-[0.28em] sm:text-2xl">
          INITIALIZING
        </h1>

        <p className="loading-subtitle mt-3 font-mono text-[10px] tracking-[0.35em]">
          EXPERIENCE
        </p>

        <div className="mt-8 flex items-center gap-2">
          <span className="loading-dot" />
          <span className="loading-dot" />
          <span className="loading-dot" />
        </div>

      </div>
    </main>
  );
}
