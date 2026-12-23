"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Send, X } from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

export default function CtaSection() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Web / Frontend Build",
    message: "",
  });

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const accent = isKernel ? "#00ff88" : "#7dd3fc";
  const accentSoft = isKernel
    ? "rgba(0, 255, 136, 0.14)"
    : "rgba(125, 211, 252, 0.14)";
  const glowColor = isKernel
    ? "rgba(0, 255, 136, 0.28)"
    : "rgba(125, 211, 252, 0.26)";

  const handleOpen = () => {
    setSubmitted(false);
    setOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setForm({
      name: "",
      email: "",
      projectType: "Web / Frontend Build",
      message: "",
    });
    setSubmitted(false);
    setOpen(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-transparent py-28 px-6 text-[#f5f5f5]"
    >
      {/* Clean CTA Block */}
      <div className="mx-auto max-w-4xl rounded-3xl bg-[#090909]/85 backdrop-blur-md border border-white/10 px-6 py-14 sm:px-12 text-center space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-neutral-400">
          <span
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: accent,
              boxShadow: `0 0 10px ${accent}`,
            }}
          />
          <span>Start a Conversation</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-semibold tracking-tight text-white">
          Let&apos;s build something sharp.
        </h2>

        <p className="mx-auto max-w-xl text-sm sm:text-base text-neutral-400 leading-relaxed">
          Have a website, SaaS interface, or product idea in mind? Send a
          message and let&apos;s discuss scope and timeline.
        </p>

        <div className="pt-2">
          <button
            type="button"
            onClick={handleOpen}
            className="slab-3d cursor-pointer group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
            style={{
              borderRadius: "var(--radius-pill, 9999px)",
              background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(10, 10, 10, 0.92) 100%)`,
              color: "#ffffff",
              border: `1px solid ${accent}`,
              boxShadow: `0 10px 26px -10px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 0 rgba(0, 0, 0, 0.85)`,
            }}
          >
            <span>Send a Message</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: accent }}
            />
          </button>
        </div>
      </div>

      {/* Contact Form Modal */}
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#0a0a0a] border border-white/15 p-6 sm:p-8 text-left shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div
                  className="text-[11px] font-mono uppercase tracking-[0.18em] mb-1"
                  style={{ color: accent }}
                >
                  Contact
                </div>
                <h3
                  id="contact-modal-title"
                  className="text-xl font-semibold text-white"
                >
                  Send a Message
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-2 text-neutral-300 transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-6 text-center space-y-4">
                <CheckCircle2
                  className="mx-auto h-10 w-10"
                  style={{ color: accent }}
                />
                <div className="space-y-1">
                  <p className="text-base font-semibold text-white">
                    Message ready
                  </p>
                  <p className="text-sm text-neutral-400">
                    Thanks, {form.name || "there"}. Hook this form to your API
                    route, Resend, or Formspree endpoint to deliver messages.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="cursor-pointer inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-xs font-mono text-neutral-400">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-mono text-neutral-400">
                      Email
                    </span>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Project Type
                  </span>
                  <select
                    value={form.projectType}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/30"
                  >
                    <option value="Web / Frontend Build">
                      Web / Frontend Build
                    </option>
                    <option value="Next.js Full-Stack App">
                      Next.js Full-Stack App
                    </option>
                    <option value="UI Redesign / Polish">
                      UI Redesign / Polish
                    </option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Message
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Tell me about what you're building..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#111111] px-3.5 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                  />
                </label>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="cursor-pointer rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="slab-3d cursor-pointer inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5"
                    style={{
                      borderRadius: "var(--radius-pill, 9999px)",
                      background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(10, 10, 10, 0.92) 100%)`,
                      color: "#ffffff",
                      border: `1px solid ${accent}`,
                      boxShadow: `0 10px 26px -10px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 0 rgba(0, 0, 0, 0.85)`,
                    }}
                  >
                    <Send className="h-4 w-4" style={{ color: accent }} />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}