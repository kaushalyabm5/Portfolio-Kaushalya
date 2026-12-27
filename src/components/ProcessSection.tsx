
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Headphones,
  Lightbulb,
  Code2,
  Rocket,
  TrendingUp,
  Check,
} from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

const steps = [
  {
    number: "01",
    title: "Listen",
    description:
      "I listen to your requirements, ideas, and goals to understand exactly what you need.",
    detail: "Understanding your vision",
    icon: Headphones,
    points: ["Your requirements", "Your ideas", "Your goals"],
  },
  {
    number: "02",
    title: "Think",
    description:
      "I explore your ideas, plan the right approach, and decide how to make your project work best.",
    detail: "Planning the right solution",
    icon: Lightbulb,
    points: ["Research and ideas", "Project planning", "The right approach"],
  },
  {
    number: "03",
    title: "Design & Code",
    description:
      "I turn the plan into a clean design and build a responsive, functional website.",
    detail: "Bringing ideas to life",
    icon: Code2,
    points: [
      "Clean visual design",
      "Responsive development",
      "Smooth functionality",
    ],
  },
  {
    number: "04",
    title: "Ship",
    description:
      "I test everything, make final improvements, and launch your website so it's ready for the world.",
    detail: "Getting your website online",
    icon: Rocket,
    points: ["Final testing", "Quality improvements", "Website launch"],
  },
  {
    number: "05",
    title: "Measure",
    description:
      "I review how your website performs, understand what can be improved, and help it grow.",
    detail: "Making things better",
    icon: TrendingUp,
    points: [
      "Performance review",
      "Finding improvements",
      "Continuous growth",
    ],
  },
];

export default function ProcessSection() {
  const { mode } = useSystemMode();

  const [activeStep, setActiveStep] = useState(0);

  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const isKernel = mode === "kernel";

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(
              (entry.target as HTMLElement).dataset.step
            );

            if (!Number.isNaN(index)) {
              setActiveStep(index);
            }
          }
        });
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: 0,
      }
    );

    stepRefs.current.forEach((element) => {
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  // Keep the active tab visible on smaller screens.
  useEffect(() => {
    if (window.matchMedia("(max-width: 1024px)").matches) {
      tabRefs.current[activeStep]?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [activeStep]);

  const goToStep = (index: number) => {
    stepRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setActiveStep(index);
  };

  const currentStep = steps[activeStep];
  const ActiveIcon = currentStep.icon;

  return (
    <section
      className="process-section"
      data-mode={mode}
      id="process"
    >
      <div className="process-track">
        {/* Scroll triggers */}
        <div className="process-triggers">
          {steps.map((step, index) => (
            <div
              key={step.number}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              data-step={index}
              className="process-trigger"
            />
          ))}
        </div>

        {/* Sticky content */}
        <div className="process-sticky">
          <div className="process-sticky-heading">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-white">
              The Process
            </h2>
          </div>

          <div className="process-content-wrapper">
            {/* Navigation */}
            <div className="process-navigation">
              <div className="process-tabs">
                {steps.map((step, index) => (
                  <button
                    key={step.number}
                    ref={(element) => {
                      tabRefs.current[index] = element;
                    }}
                    type="button"
                    onClick={() => goToStep(index)}
                    className={`process-tab ${
                      activeStep === index ? "active" : ""
                    }`}
                    aria-label={`Go to step ${step.number}: ${step.title}`}
                    aria-current={
                      activeStep === index ? "step" : undefined
                    }
                  >
                    <span className="tab-number">
                      {step.number}
                    </span>

                    <span className="tab-title">
                      {step.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Active step */}
            <div className="process-content" key={activeStep}>
              <div className="process-copy">
                <span className="process-step-label">
                  STEP {currentStep.number}
                </span>

                <h3>{currentStep.title}</h3>

                <p className="process-description">
                  {currentStep.description}
                </p>

                <div className="process-detail">
                  <span className="detail-line" />
                  {currentStep.detail}
                </div>

                <ul className="process-points">
                  {currentStep.points.map((point) => (
                    <li key={point}>
                      <span className="point-check">
                        <Check size={12} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Visual */}
              <div className="process-visual">
                <div className="visual-orbit orbit-one" />
                <div className="visual-orbit orbit-two" />

                <div className="visual-glow" />

                <div className="visual-card">
                  <span className="visual-card-number">
                    {currentStep.number}
                  </span>

                  <div className="visual-icon">
                    <ActiveIcon size={46} strokeWidth={1.3} />
                  </div>

                  <span className="visual-card-title">
                    {currentStep.title}
                  </span>

                  <span className="visual-card-caption">
                    {currentStep.detail}
                  </span>
                </div>

                <span className="visual-decoration decoration-one" />
                <span className="visual-decoration decoration-two" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .process-section {
          --process-accent: var(--accent);
          --process-text: var(--text-primary);
          --process-muted: var(--text-muted);
          --process-border: var(--border-subtle);

          position: relative;
          padding: 130px 6% 80px;
          color: var(--process-text);
          background: transparent;
          overflow: clip;
        }

        /* Scroll track */

        .process-track {
          position: relative;
          height: 360vh;
          max-width: 1200px;
          margin: 0 auto;
        }

        .process-triggers {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .process-trigger {
          position: absolute;
          left: 0;
          width: 1px;
          height: 20%;
          pointer-events: none;
        }

        .process-trigger:nth-child(1) {
          top: 0%;
        }

        .process-trigger:nth-child(2) {
          top: 20%;
        }

        .process-trigger:nth-child(3) {
          top: 40%;
        }

        .process-trigger:nth-child(4) {
          top: 60%;
        }

        .process-trigger:nth-child(5) {
          top: 80%;
        }

        /* Sticky layout */

        .process-sticky {
          position: sticky;
          top: 80px;
          height: calc(100svh - 120px);
          min-height: 600px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: stretch;
        }

        .process-sticky-heading {
          flex-shrink: 0;
          margin-bottom: 28px;
          text-align: center;
        }

        .process-content-wrapper {
          width: 100%;
          background: transparent;
          border: none;
          border-radius: 0;
        }

        /* Navigation */

        .process-navigation {
          padding: 0 0 25px;
          margin-bottom: 20px;
        }

        .process-tabs {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          width: fit-content;
          max-width: 100%;
          margin: 0 auto;
          gap: 8px;
        }

        .process-tab {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 48px;
          padding: 12px 18px;
          border: 1px solid var(--process-border);
          border-radius: ${isKernel ? "7px" : "13px"};
          background: linear-gradient(
            145deg,
            rgba(255, 255, 255, 0.055),
            rgba(255, 255, 255, 0.015)
          );
          color: var(--process-muted);
          font-family: inherit;
          font-size: 12px;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          box-shadow:
            0 4px 0 rgba(0, 0, 0, 0.22),
            inset 0 1px 0 rgba(255, 255, 255, 0.07);
          transform: translateY(0);
          transition:
            color 0.25s ease,
            background 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            transform 0.25s ease;
        }

        .process-tab:hover {
          color: var(--process-text);
          border-color: color-mix(
            in srgb,
            var(--process-accent) 45%,
            var(--process-border)
          );
          transform: translateY(-2px);
          box-shadow:
            0 6px 0 rgba(0, 0, 0, 0.22),
            0 8px 22px color-mix(
              in srgb,
              var(--process-accent) 10%,
              transparent
            ),
            inset 0 1px 0 rgba(255, 255, 255, 0.09);
        }

        .process-tab:active {
          transform: translateY(2px);
          box-shadow:
            0 1px 0 rgba(0, 0, 0, 0.25),
            inset 0 2px 5px rgba(0, 0, 0, 0.16);
        }

        .process-tab.active {
          color: var(--process-accent);
          border-color: color-mix(
            in srgb,
            var(--process-accent) 58%,
            var(--process-border)
          );
          background: ${isKernel
            ? "linear-gradient(145deg, rgba(0,255,136,0.17), rgba(0,255,136,0.055))"
            : "linear-gradient(145deg, rgba(125,211,252,0.19), rgba(125,211,252,0.055))"};
          box-shadow:
            0 5px 0 color-mix(
              in srgb,
              var(--process-accent) 22%,
              rgba(0, 0, 0, 0.55)
            ),
            0 10px 25px color-mix(
              in srgb,
              var(--process-accent) 13%,
              transparent
            ),
            inset 0 1px 0 rgba(255, 255, 255, 0.16);
          transform: translateY(-2px);
        }

        .tab-number {
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          opacity: 0.8;
        }

        .tab-title {
          font-size: 12px;
        }

        /* Main content */

        .process-content {
          width: 100%;
          max-width: 1120px;
          min-height: 390px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 0.9fr;
          align-items: center;
          gap: 45px;
          padding: 38px 4%;
          animation: content-enter 0.45s ease both;
        }

        .process-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          text-align: left;
          width: 100%;
          max-width: 520px;
          margin: 0 auto;
        }

        @keyframes content-enter {
          from {
            opacity: 0;
            transform: translateY(15px);
          }

          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .process-step-label {
          color: var(--process-accent);
          font-family: var(--font-mono, monospace);
          font-size: 10px;
          letter-spacing: 0.16em;
        }

        .process-copy h3 {
          font-size: clamp(34px, 4vw, 52px);
          letter-spacing: -0.045em;
          line-height: 1.1;
          font-weight: 600;
          margin: 12px 0 18px;
        }

        .process-description {
          width: 100%;
          max-width: 490px;
          color: var(--process-muted);
          font-size: 15px;
          line-height: 1.9;
          text-align: left;
        }

        .process-detail {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          margin-top: 25px;
          color: var(--process-text);
          font-size: 12px;
          font-weight: 500;
        }

        .detail-line {
          width: 25px;
          height: 1px;
          flex-shrink: 0;
          background: var(--process-accent);
        }

        .process-points {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-start;
          width: 100%;
          gap: 10px 18px;
          list-style: none;
          padding: 0;
          margin: 24px 0 0;
        }

        .process-points li {
          display: flex;
          align-items: center;
          gap: 7px;
          color: var(--process-muted);
          font-size: 11px;
        }

        .point-check {
          display: flex;
          flex-shrink: 0;
          color: var(--process-accent);
        }

        /* Right visual */

        .process-visual {
          position: relative;
          min-height: 330px;
          display: flex;
          align-items: center;
          justify-content: center;
          isolation: isolate;
        }

        .visual-glow {
          position: absolute;
          width: 210px;
          height: 210px;
          border-radius: 50%;
          background: var(--process-accent);
          opacity: 0.12;
          filter: blur(75px);
          z-index: -1;
        }

        .visual-orbit {
          position: absolute;
          width: 270px;
          height: 270px;
          border: 1px solid var(--process-border);
          border-radius: 50%;
          transform: rotate(-25deg) scaleY(0.55);
        }

        .orbit-two {
          width: 330px;
          height: 330px;
          transform: rotate(35deg) scaleY(0.55);
          border-color: color-mix(
            in srgb,
            var(--process-accent) 25%,
            transparent
          );
        }

        .visual-card {
          position: relative;
          width: 220px;
          min-height: 230px;
          padding: 25px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          border: 1px solid color-mix(
            in srgb,
            var(--process-accent) 30%,
            transparent
          );
          border-radius: ${isKernel ? "8px" : "26px"};
          background: ${isKernel
            ? "rgba(0, 255, 136, 0.045)"
            : "linear-gradient(145deg, rgba(255,255,255,0.09), rgba(120,90,180,0.07))"};
          box-shadow: 0 25px 70px rgba(0, 0, 0, 0.18);
          backdrop-filter: blur(18px);
        }

        .visual-card-number {
          position: absolute;
          top: 17px;
          right: 19px;
          font-family: var(--font-mono, monospace);
          color: var(--process-muted);
          font-size: 10px;
        }

        .visual-icon {
          color: var(--process-accent);
          margin-bottom: 20px;
          filter: drop-shadow(
            0 0 15px color-mix(
              in srgb,
              var(--process-accent) 35%,
              transparent
            )
          );
        }

        .visual-card-title {
          color: var(--process-text);
          font-size: 19px;
          font-weight: 600;
          letter-spacing: -0.03em;
        }

        .visual-card-caption {
          margin-top: 8px;
          color: var(--process-muted);
          font-size: 10px;
        }

        .visual-decoration {
          position: absolute;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--process-accent);
          box-shadow: 0 0 15px var(--process-accent);
        }

        .decoration-one {
          top: 22%;
          right: 20%;
        }

        .decoration-two {
          bottom: 20%;
          left: 19%;
          width: 5px;
          height: 5px;
          opacity: 0.6;
        }

        /* Tablet */

        @media (max-width: 1024px) {
          .process-section {
            padding: 100px 5% 65px;
          }

          .process-track {
            height: 340vh;
          }

          .process-sticky {
            top: 70px;
            height: calc(100svh - 100px);
            min-height: 580px;
          }

          /* Scrollable tabs */

          .process-navigation {
            width: 100%;
            padding: 0 0 18px;
            margin-bottom: 15px;
          }

          .process-tabs {
            width: 100%;
            max-width: 100%;
            justify-content: flex-start;
            flex-wrap: nowrap;
            gap: 10px;
            overflow-x: auto;
            overflow-y: hidden;
            padding: 5px 4px 12px;
            scroll-behavior: smooth;
            scroll-snap-type: x mandatory;
            overscroll-behavior-x: contain;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
          }

          .process-tabs::-webkit-scrollbar {
            display: none;
          }

          .process-tab {
            flex: 0 0 auto;
            scroll-snap-align: center;
          }

          /* Tablet content */

          .process-content {
            grid-template-columns: 1fr;
            gap: 5px;
            padding: 20px 3%;
          }

          .process-copy {
            max-width: 600px;
          }

          .process-visual {
            min-height: 210px;
          }

          .visual-card {
            width: 175px;
            min-height: 175px;
          }

          .visual-icon {
            margin-bottom: 12px;
          }

          .visual-icon :global(svg) {
            width: 36px;
            height: 36px;
          }

          .visual-orbit {
            width: 210px;
            height: 210px;
          }

          .orbit-two {
            width: 260px;
            height: 260px;
          }
        }

        /* Mobile */

        @media (max-width: 600px) {
          .process-section {
            padding: 75px 5% 50px;
          }

          .process-track {
            height: 340vh;
          }

          .process-sticky {
            top: 65px;
            height: auto;
            min-height: calc(100svh - 85px);
            justify-content: center;
          }

          .process-sticky-heading {
            margin-bottom: 22px;
          }

          .process-sticky-heading h2 {
            font-size: 30px;
          }

          .process-navigation {
            padding-bottom: 12px;
            margin-bottom: 10px;
          }

          .process-tabs {
            gap: 8px;
            padding: 5px 3px 12px;
          }

          .process-tab {
            min-height: 43px;
            padding: 10px 13px;
            gap: 7px;
            border-radius: ${isKernel ? "6px" : "11px"};
          }

          .tab-number {
            font-size: 9px;
          }

          .tab-title {
            font-size: 11px;
          }

          .process-content {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            padding: 15px 2% 0;
            min-height: 0;
          }

          .process-copy {
            width: 100%;
            max-width: 100%;
            margin: 0;
          }

          .process-step-label {
            font-size: 9px;
          }

          .process-copy h3 {
            font-size: 34px;
            margin: 10px 0 13px;
          }

          .process-description {
            max-width: 100%;
            font-size: 13px;
            line-height: 1.75;
          }

          .process-detail {
            margin-top: 18px;
            font-size: 11px;
          }

          .process-points {
            margin-top: 17px;
            gap: 9px 14px;
          }

          .process-points li {
            font-size: 10px;
          }

          .process-visual {
            min-height: 155px;
            margin-top: 8px;
          }

          .visual-card {
            width: 145px;
            min-height: 135px;
            padding: 15px;
            border-radius: ${isKernel ? "7px" : "20px"};
          }

          .visual-card-number {
            top: 12px;
            right: 14px;
            font-size: 9px;
          }

          .visual-icon {
            margin-bottom: 8px;
          }

          .visual-icon :global(svg) {
            width: 30px;
            height: 30px;
          }

          .visual-card-title {
            font-size: 15px;
          }

          .visual-card-caption {
            font-size: 9px;
          }

          .visual-orbit {
            width: 170px;
            height: 170px;
          }

          .orbit-two {
            width: 210px;
            height: 210px;
          }

          .visual-glow {
            width: 130px;
            height: 130px;
            filter: blur(50px);
          }

          .decoration-one {
            top: 15%;
            right: 20%;
          }

          .decoration-two {
            bottom: 15%;
            left: 20%;
          }
        }

        @media (max-width: 380px) {
          .process-copy h3 {
            font-size: 30px;
          }

          .process-description {
            font-size: 12px;
          }

          .process-points {
            gap: 8px 10px;
          }

          .process-points li {
            font-size: 9px;
          }

          .process-visual {
            min-height: 135px;
          }

          .visual-card {
            width: 130px;
            min-height: 125px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .process-content {
            animation: none;
          }

          .process-tab {
            transition: none;
          }

          .process-tabs {
            scroll-behavior: auto;
          }
        }
      `}</style>
    </section>
  );
}
