
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import p1 from "@/assets/portfolio/p1.jpg";
import p2 from "@/assets/portfolio/p2.jpg";
import p3 from "@/assets/portfolio/p3.jpg";
import p4 from "@/assets/portfolio/p4.jpg";
import p5 from "@/assets/portfolio/p5.jpg";
import p6 from "@/assets/portfolio/p6.jpg";
import p7 from "@/assets/portfolio/p7.jpg";
import p8 from "@/assets/portfolio/p8.jpg";
import p9 from "@/assets/portfolio/p9.jpg";
import p10 from "@/assets/portfolio/p10.jpg";

import { useSystemMode } from "@/context/ModeContext";

const PROJECTS = [
  {
    id: "alfred",
    title: "Alfred AI",
    tag: "Next.js · PostgreSQL",
    image: p1,
  },
  {
    id: "avenor",
    title: "Avenor Concierge",
    tag: "Luxury Rental UI",
    image: p2,
  },
  {
    id: "vivid",
    title: "Vivid.Co",
    tag: "Salon Platform",
    image: p3,
  },
  {
    id: "bird-paradise",
    title: "Bird Paradise Inn",
    tag: "Hospitality Web",
    image: p4,
  },
  {
    id: "superbike",
    title: "Superbike Showroom",
    tag: "Express · MySQL",
    image: p5,
  },
  {
    id: "revo",
    title: "REVO.AI",
    tag: "Predictive Concept",
    image: p6,
  },
  {
    id: "project-seven",
    title: "Project Seven",
    tag: "Web Application",
    image: p7,
  },
  {
    id: "project-eight",
    title: "Project Eight",
    tag: "Creative Development",
    image: p8,
  },
  {
    id: "project-nine",
    title: "Project Nine",
    tag: "Digital Experience",
    image: p9,
  },
  {
    id: "project-ten",
    title: "Project Ten",
    tag: "Modern Web Design",
    image: p10,
  },
];

export default function PortfolioCards() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = sectionRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  return (
    <section
      id="all-projects"
      ref={sectionRef}
      className="relative w-full bg-transparent px-6 py-20 sm:py-24"
      style={{ color: "var(--text-primary)" }}
    >
      <div
        className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-6 opacity-0"
        }`}
      >
        {/* Section Header */}
       

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Link
              key={project.id}
              href={`/portfolio/${project.id}`}
              className="group relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: "var(--surface)",
                borderColor: "var(--border-subtle)",
                boxShadow: "var(--shadow-3d)",
              }}
            >
              {/* Project Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={project.image.src}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                {/* Project Number */}
                <span
                  className="absolute left-4 top-4 rounded-full border px-3 py-1 text-[10px] font-mono backdrop-blur-md"
                  style={{
                    color: accent,
                    borderColor: `${accent}50`,
                    backgroundColor: "rgba(0,0,0,0.55)",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Hover Indicator */}
                <div
                  className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                  style={{
                    color: accent,
                    borderColor: `${accent}70`,
                    backgroundColor: "rgba(0,0,0,0.65)",
                  }}
                >
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              {/* Project Details */}
              <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <h3
                    className="truncate text-base font-semibold transition-colors duration-300"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {project.title}
                  </h3>

                  <p
                    className="mt-1 truncate text-xs font-mono"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {project.tag}
                  </p>
                </div>

                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: accent }}
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
