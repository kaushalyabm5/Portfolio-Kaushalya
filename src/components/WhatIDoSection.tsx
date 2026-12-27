
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Globe2,
  Layers3,
  LayoutDashboard,
  Monitor,
  Activity,
  Database,
  PanelsTopLeft,
  Code2,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    category: "WEB DEVELOPMENT",
    title: "Business Websites",
    description:
      "Modern, responsive websites that help businesses build a strong online presence and connect with their customers.",
    tags: ["Business Websites", "Landing Pages", "Portfolio Websites"],
    icon: Globe2,
    visual: "website",
  },
  {
    number: "02",
    category: "APPLICATION DEVELOPMENT",
    title: "Web Applications",
    description:
      "Interactive web applications that transform ideas into functional digital experiences with useful features.",
    tags: ["Web Applications", "Interactive UI", "User Experiences"],
    icon: Layers3,
    visual: "application",
  },
  {
    number: "03",
    category: "SYSTEM DEVELOPMENT",
    title: "Custom Web Systems",
    description:
      "Purpose-built systems that help businesses manage operations, track information and work more efficiently.",
    tags: ["Admin Dashboards", "Tracking Systems", "Management Systems"],
    icon: LayoutDashboard,
    visual: "system",
  },
];

function WebsiteVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow-color),transparent_70%)]" />

      <div className="relative w-[82%] -rotate-2 rounded-xl border border-[var(--border-strong)]/50 bg-[#101521] p-2 shadow-[0_25px_55px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
        <div className="mb-2 flex items-center gap-1.5 border-b border-white/10 pb-2">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-yellow-400/80" />
          <span className="h-1.5 w-1.5 rounded-full bg-green-400/80" />
          <div className="ml-2 h-2 w-1/3 rounded-full bg-white/10" />
        </div>

        <div className="relative flex min-h-[100px] flex-col justify-center overflow-hidden rounded-lg bg-gradient-to-br from-[#202c43] via-[#182033] to-[#101521] p-3">
          <div className="absolute -right-8 -top-12 h-32 w-32 rounded-full border border-sky-300/20" />
          <div className="absolute -right-3 -top-7 h-24 w-24 rounded-full border border-sky-300/20" />

          <span className="relative text-[8px] tracking-[0.25em] text-sky-300">
            YOUR BRAND
          </span>
          <div className="relative mt-3 h-3 w-3/4 rounded-sm bg-white/90" />
          <div className="relative mt-2 h-1.5 w-1/2 rounded-full bg-white/30" />
          <div className="relative mt-4 w-fit rounded-md border border-sky-300/30 bg-sky-300/15 px-3 py-1.5 text-[7px] text-sky-200">
            Explore more
          </div>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {["w-3/4", "w-1/2", "w-2/3"].map((width, index) => (
            <div key={index} className="rounded-md bg-white/[0.06] p-1.5">
              <div className={`h-1.5 ${width} rounded-full bg-sky-300/60`} />
              <div className="mt-2 h-1 w-full rounded-full bg-white/15" />
              <div className="mt-1 h-1 w-2/3 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)]/50 bg-[var(--surface-elevated)] text-[var(--accent)] shadow-xl">
        <Monitor size={16} />
      </div>
    </div>
  );
}

function ApplicationVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow-color),transparent_70%)]" />

      <div className="relative flex w-[86%] -rotate-2 overflow-hidden rounded-xl border border-[var(--border-strong)]/40 bg-[#0d121b] shadow-[0_25px_55px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
        <div className="flex w-[25%] flex-col items-center gap-2.5 border-r border-white/10 bg-white/[0.025] py-3">
          <div className="mb-1 flex h-6 w-6 items-center justify-center rounded-lg bg-[var(--accent)]/20 text-[var(--accent)]">
            <Code2 size={13} />
          </div>
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className={`h-1.5 rounded-full bg-white/15 ${
                item === 1 ? "w-7 bg-[var(--accent)]/60" : "w-5"
              }`}
            />
          ))}
        </div>

        <div className="flex-1 p-2.5">
          <div className="flex items-center justify-between">
            <div className="h-2 w-1/3 rounded-full bg-white/70" />
            <div className="h-5 w-10 rounded-md bg-[var(--accent)]/20" />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-1.5">
            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5">
              <Activity size={12} className="text-[var(--accent)]" />
              <div className="mt-2 h-1.5 w-3/4 rounded-full bg-white/50" />
              <div className="mt-1 h-1 w-1/2 rounded-full bg-white/15" />
            </div>

            <div className="rounded-lg border border-white/10 bg-white/[0.04] p-1.5">
              <Database size={12} className="text-[var(--accent)]" />
              <div className="mt-2 h-1.5 w-2/3 rounded-full bg-white/50" />
              <div className="mt-1 h-1 w-1/2 rounded-full bg-white/15" />
            </div>
          </div>

          <div className="mt-2 flex h-10 items-end gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2 pb-1.5">
            {[35, 55, 42, 75, 48, 90, 65, 100, 70, 85].map(
              (height, index) => (
                <div
                  key={index}
                  style={{ height: `${height}%` }}
                  className="flex-1 rounded-t-sm bg-[var(--accent)]/60"
                />
              )
            )}
          </div>
        </div>
      </div>

      <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)]/50 bg-[var(--surface-elevated)] text-[var(--accent)] shadow-xl">
        <PanelsTopLeft size={16} />
      </div>
    </div>
  );
}

function SystemVisual() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow-color),transparent_70%)]" />

      <div className="relative w-[84%] -rotate-2 rounded-xl border border-[var(--border-strong)]/40 bg-[#0c1311] p-2.5 shadow-[0_25px_55px_rgba(0,0,0,0.5)] transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[var(--accent)]/15 text-[var(--accent)]">
              <LayoutDashboard size={12} />
            </div>
            <div>
              <div className="h-1.5 w-14 rounded-full bg-white/70" />
              <div className="mt-1 h-1 w-9 rounded-full bg-white/20" />
            </div>
          </div>
          <Sparkles size={14} className="text-[var(--accent)]" />
        </div>

        <div className="mt-2.5 grid grid-cols-3 gap-1.5">
          {["84%", "126", "98%"].map((value, index) => (
            <div
              key={value}
              className="rounded-md border border-white/10 bg-white/[0.04] p-1.5"
            >
              <div className="text-[9px] font-semibold text-white/80">
                {value}
              </div>
              <div className="mt-1 h-1 w-full rounded-full bg-white/10" />
              <div
                className={`mt-1 h-1 rounded-full bg-[var(--accent)]/60 ${
                  index === 1 ? "w-2/3" : "w-full"
                }`}
              />
            </div>
          ))}
        </div>

        <div className="mt-2.5 rounded-md border border-white/10 bg-white/[0.025] p-1.5">
          <div className="mb-1.5 flex items-center justify-between">
            <div className="h-1.5 w-1/3 rounded-full bg-white/50" />
            <div className="h-1 w-8 rounded-full bg-[var(--accent)]/60" />
          </div>
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 border-t border-white/[0.06] py-1.5"
            >
              <div className="h-3.5 w-3.5 rounded bg-[var(--accent)]/15" />
              <div className="h-1 w-1/3 rounded-full bg-white/30" />
              <div className="ml-auto h-1 w-8 rounded-full bg-white/15" />
              <div className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-strong)]/50 bg-[var(--surface-elevated)] text-[var(--accent)] shadow-xl">
        <Activity size={16} />
      </div>
    </div>
  );
}

export default function WhatIDoSection() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Update arrow button states based on scroll position
  const updateScrollButtons = useCallback(() => {
    const container = carouselRef.current;

    if (!container) return;

    const maxScroll = container.scrollWidth - container.clientWidth;

    setCanScrollLeft(container.scrollLeft > 2);
    setCanScrollRight(container.scrollLeft < maxScroll - 2);
  }, []);

  // Initialize and listen for scrolling / resizing
  useEffect(() => {
    const container = carouselRef.current;

    if (!container) return;

    updateScrollButtons();

    container.addEventListener("scroll", updateScrollButtons, {
      passive: true,
    });

    const resizeObserver = new ResizeObserver(updateScrollButtons);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", updateScrollButtons);
      resizeObserver.disconnect();
    };
  }, [updateScrollButtons]);

  // Scroll one card at a time
  const scrollCarousel = (direction: "left" | "right") => {
    const container = carouselRef.current;

    if (!container) return;

    const firstCard = container.firstElementChild as HTMLElement | null;

    if (!firstCard) return;

    const styles = window.getComputedStyle(container);
    const gap = parseFloat(styles.columnGap) || 0;
    const scrollAmount = firstCard.getBoundingClientRect().width + gap;

    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="what-i-do"
      className="relative overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:px-12"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[var(--accent)] opacity-[0.035] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-normal tracking-tight sm:text-4xl">
            What I Do
          </h2>
        </div>

        {/* Carousel Wrapper */}
        <div className="relative">

          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => scrollCarousel("left")}
            disabled={!canScrollLeft}
            aria-label="Previous services"
            className="absolute -left-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-xl transition-all duration-200 hover:scale-110 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 disabled:pointer-events-none disabled:opacity-0 sm:flex xl:hidden"
          >
            <ArrowLeft size={18} />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => scrollCarousel("right")}
            disabled={!canScrollRight}
            aria-label="Next services"
            className="absolute -right-2 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-primary)] shadow-xl transition-all duration-200 hover:scale-110 hover:border-[var(--accent)] hover:text-[var(--accent)] active:scale-95 disabled:pointer-events-none disabled:opacity-0 sm:flex xl:hidden"
          >
            <ArrowRight size={18} />
          </button>

          {/* Service Cards */}
          <div
            ref={carouselRef}
            onScroll={updateScrollButtons}
            className="
              flex gap-5 overflow-x-auto overscroll-x-contain
              snap-x snap-mandatory scroll-smooth
              pb-3
              [scrollbar-width:none]
              [&::-webkit-scrollbar]:hidden
              sm:gap-6
              xl:grid xl:grid-cols-3 xl:gap-8
              xl:overflow-visible xl:pb-0
              xl:snap-none
            "
          >
            {services.map((service) => (
              <article
                key={service.number}
                className="
                  group relative flex min-w-0 shrink-0 snap-center flex-col
                  overflow-hidden rounded-[var(--radius-card)]
                  border border-[var(--border-subtle)]
                  bg-[var(--surface)] p-3
                  shadow-[var(--shadow-3d)] backdrop-blur-xl
                  transition-all duration-500 ease-out
                  hover:-translate-y-2
                  hover:border-[var(--border-strong)]
                  hover:shadow-[0_30px_70px_-20px_var(--glow-color),var(--shadow-3d)]
                  w-[88%]
                  sm:w-[65%]
                  md:w-[48%]
                  xl:w-auto xl:shrink
                  sm:p-3.5
                "
              >
                {/* Visual Preview */}
                <div className="relative h-40 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-black/20 sm:h-44">
                  {service.visual === "website" && <WebsiteVisual />}
                  {service.visual === "application" && <ApplicationVisual />}
                  {service.visual === "system" && <SystemVisual />}
                </div>

                {/* Card Content */}
                <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                  <h3 className="text-lg font-semibold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-xs leading-6 text-[var(--text-muted)]">
                    {service.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-1.5 text-[8px] text-[var(--text-muted)] transition-colors duration-300 group-hover:border-[var(--border-strong)]/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-5 right-5 h-px origin-left scale-x-0 bg-[var(--accent)] opacity-70 transition-transform duration-500 group-hover:scale-x-100" />
              </article>
            ))}
          </div>
        </div>

        {/* Mobile Carousel Indicators */}
        <div className="mt-5 flex items-center justify-center gap-2 xl:hidden">
          {services.map((service, index) => (
            <span
              key={service.number}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === 0
                  ? "w-6 bg-[var(--accent)]"
                  : "w-2 bg-[var(--border-strong)]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
