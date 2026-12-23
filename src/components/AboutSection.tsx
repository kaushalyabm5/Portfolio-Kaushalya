
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import portraitImg from "@/assets/7.png";
import { useSystemMode } from "@/context/ModeContext";

const STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "MySQL",
];

export default function AboutSection() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  const [visible, setVisible] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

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
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const card = portraitRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      x: (0.5 - y) * 8,
      y: (x - 0.5) * 8,
    });
  };

  const resetTilt = () => {
    setTilt({ x: 0, y: 0 });
  };

  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`about-root ${visible ? "is-visible" : ""}`}
      style={
        {
          "--about-accent": accent,
        } as React.CSSProperties
      }
    >
      <div className="about-container">

        {/* Section Header */}
  

        {/* Main Content */}
        <div className="about-grid">

          {/* Portrait */}
          <div className="about-portrait-column about-reveal about-delay-1">

            <div
              ref={portraitRef}
              className={`about-portrait ${
                isKernel ? "kernel-portrait" : "ambient-portrait"
              }`}
              onMouseMove={handleMouseMove}
              onMouseLeave={resetTilt}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              <Image
                src={portraitImg}
                alt="Kaushalya Udayashan"
                fill
                priority
                sizes="(max-width: 768px) 280px, 380px"
                placeholder="blur"
                className="about-image"
              />
            </div>

          

          </div>

          {/* Biography */}
          <div className="about-content about-reveal about-delay-2">

            <p className="about-description">
              I'm a web developer passionate about building
              modern digital experiences through thoughtful
              design and engineering.
            </p>

            <p className="about-description secondary">
              Currently pursuing a BSc (Hons) in Information
              Technology and Management at the University of
              Moratuwa, while developing real-world websites
              and digital products.
            </p>

            {/* Education */}
            <div className="about-education">
              <span className="education-label">
                EDUCATION
              </span>

              <div>
                <span className="education-name">
                  University of Moratuwa
                </span>

                <span className="education-detail">
                  BSc (Hons) · IT & Management
                </span>
              </div>
            </div>

            {/* Technologies */}
            <div className="about-stack">
              <span className="stack-label">
                TECHNOLOGIES
              </span>

              <div className="stack-list">
                {STACK.map((tech, index) => (
                  <span key={tech}>
                    {tech}
                    {index !== STACK.length - 1 && (
                      <span className="stack-separator">·</span>
                    )}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>

       

      </div>

      <style jsx>{`

        /* Main Section */

        .about-root {
          position: relative;
          width: 100%;
          padding: 120px 24px;
          background: transparent;
          color: #f5f5f5;
          overflow: hidden;
        }

        .about-container {
          max-width: 1160px;
          margin: 0 auto;
        }

        /* Header */

        .about-header {
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 90px;
        }

        .about-eyebrow {
          font-family: monospace;
          font-size: 11px;
          letter-spacing: 0.16em;
          color: #999;
          white-space: nowrap;
        }

        .about-eyebrow span {
          color: var(--about-accent);
          margin: 0 5px;
        }

        .about-header-line {
          height: 1px;
          flex: 1;
          background: rgba(255,255,255,0.12);
        }

        /* Main Grid */

        .about-grid {
          display: grid;
          grid-template-columns: 0.85fr 1.15fr;
          gap: 100px;
          align-items: center;
        }

        /* Portrait */

        .about-portrait-column {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .about-portrait {
          position: relative;
          width: 100%;
          max-width: 370px;
          aspect-ratio: 1 / 1;
          overflow: hidden;
          background: #111;
          border: 1px solid rgba(255,255,255,0.12);
          transition:
            transform 0.2s ease-out,
            border-radius 0.4s ease,
            border-color 0.3s ease;
          will-change: transform;
        }

        /* Ambient Mode */

        .about-portrait.ambient-portrait {
          border-radius: 24px;
        }

        /* Kernel Mode */

        .about-portrait.kernel-portrait {
          border-radius: 0;
        }

        .about-portrait:hover {
          border-color: var(--about-accent);
        }

        /* Image - Prevent Distortion */

        .about-image {
          width: 100% !important;
          height: 100% !important;
          object-fit: cover !important;
          object-position: center center;
          display: block;
          filter: grayscale(100%);
          transform: scale(1);
          transition:
            filter 0.6s ease,
            transform 0.8s ease;
        }

        .about-portrait:hover .about-image {
          filter: grayscale(0%);
          transform: scale(1.04);
        }

        /* Image Caption */

        .about-image-caption {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 24px;
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 0.13em;
          color: #888;
        }

        .about-caption-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--about-accent);
        }

        /* Biography */

        .about-content {
          max-width: 580px;
        }

        .about-label {
          display: block;
          font-family: monospace;
          font-size: 10px;
          letter-spacing: 0.17em;
          color: var(--about-accent);
          margin-bottom: 22px;
        }

        .about-title {
          font-size: clamp(34px, 4.3vw, 57px);
          line-height: 1.12;
          letter-spacing: -0.055em;
          font-weight: 500;
          color: #fff;
          margin: 0 0 28px;
        }

        .about-title span {
          color: #777;
        }

        .about-description {
          font-size: 15px;
          line-height: 1.85;
          color: #c4c4c4;
          margin: 0 0 15px;
          max-width: 520px;
        }

        .about-description.secondary {
          color: #777;
        }

        /* Education */

        .about-education {
          display: flex;
          align-items: flex-start;
          gap: 40px;
          padding: 25px 0;
          margin-top: 22px;
          border-top: 1px solid rgba(255,255,255,0.12);
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }

        .education-label,
        .stack-label {
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #777;
          min-width: 95px;
          padding-top: 3px;
        }

        .education-name {
          display: block;
          font-size: 14px;
          font-weight: 500;
          color: #eee;
        }

        .education-detail {
          display: block;
          font-size: 12px;
          color: #777;
          margin-top: 6px;
        }

        /* Technology Stack */

        .about-stack {
          display: flex;
          align-items: flex-start;
          gap: 40px;
          padding-top: 25px;
        }

        .stack-list {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          font-family: monospace;
          font-size: 11px;
          line-height: 1.8;
          color: #c5c5c5;
        }

        .stack-separator {
          color: #555;
          margin-left: 8px;
        }

        /* Bottom */

        .about-bottom {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          margin-top: 100px;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.12);
          font-family: monospace;
          font-size: 9px;
          letter-spacing: 0.12em;
          color: #666;
        }

        /* Reveal Animation */

        .about-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition:
            opacity 0.8s cubic-bezier(0.22,1,0.36,1),
            transform 0.8s cubic-bezier(0.22,1,0.36,1);
        }

        .is-visible .about-reveal {
          opacity: 1;
          transform: translateY(0);
        }

        .about-delay-1 {
          transition-delay: 0.12s;
        }

        .about-delay-2 {
          transition-delay: 0.24s;
        }

        .about-delay-3 {
          transition-delay: 0.36s;
        }

        /* Responsive */

        @media (max-width: 900px) {

          .about-grid {
            grid-template-columns: 1fr;
            gap: 65px;
          }

          .about-portrait {
            max-width: 300px;
          }

          .about-content {
            max-width: 650px;
            margin: 0 auto;
          }

          .about-header {
            margin-bottom: 60px;
          }

          .about-bottom {
            margin-top: 70px;
          }

        }

        @media (max-width: 600px) {

          .about-root {
            padding: 85px 22px;
          }

          .about-grid {
            gap: 50px;
          }

          .about-portrait {
            max-width: 250px;
          }

          .about-title {
            font-size: 38px;
          }

          .about-description {
            font-size: 14px;
          }

          .about-education,
          .about-stack {
            gap: 18px;
            flex-direction: column;
          }

          .about-bottom {
            flex-direction: column;
            gap: 12px;
            font-size: 8px;
          }

        }

        /* Reduced Motion */

        @media (prefers-reduced-motion: reduce) {

          .about-reveal {
            opacity: 1;
            transform: none;
            transition: none;
          }

          .about-portrait,
          .about-image {
            transition: none;
          }

        }

        /* Touch Devices */

        @media (hover: none) {
          .about-image {
            filter: grayscale(0%);
          }
        }

      `}</style>
    </section>
  );
}
