
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

export default function SmoothScroll() {
  useEffect(() => {
    const desktopQuery = window.matchMedia(
      "(min-width: 1200px) and (hover: hover) and (pointer: fine)"
    );

    let lenis: Lenis | null = null;
    let animationFrameId = 0;

    const startSmoothScroll = () => {
      if (!desktopQuery.matches || lenis) return;

      lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1,
      });

      const raf = (time: number) => {
        lenis?.raf(time);
        animationFrameId = requestAnimationFrame(raf);
      };

      animationFrameId = requestAnimationFrame(raf);
    };

    const stopSmoothScroll = () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = 0;
      }

      lenis?.destroy();
      lenis = null;
    };

    const handleDeviceChange = () => {
      if (desktopQuery.matches) {
        startSmoothScroll();
      } else {
        stopSmoothScroll();
      }
    };

    handleDeviceChange();

    desktopQuery.addEventListener("change", handleDeviceChange);

    return () => {
      desktopQuery.removeEventListener("change", handleDeviceChange);
      stopSmoothScroll();
    };
  }, []);

  return null;
}
