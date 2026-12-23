"use client";

import { useRef, useState, ReactNode, CSSProperties } from "react";

interface Tilt3DSurfaceProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  depth?: number;
  style?: CSSProperties;
}

export default function Tilt3DSurface({
  children,
  className = "",
  maxTilt = 9,
  depth = 18,
  style,
}: Tilt3DSurfaceProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(${depth}px)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 0.28 });
  };

  const handleLeave = () => {
    setTransform(
      "perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px)"
    );
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`relative transition-transform duration-200 ease-out will-change-transform ${className}`}
      style={{
        transform,
        transformStyle: "preserve-3d",
        ...style,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(360px circle at ${glare.x}% ${glare.y}%, var(--rim-top), transparent 70%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}