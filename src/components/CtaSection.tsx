"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Send,
  X,
  AlertCircle,
} from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";
import { createClient } from "@/lib/supabase/client";

export default function CtaSection() {
  const { mode } = useSystemMode();
  const isKernel = mode === "kernel";

  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [form, setForm] = useState({
    name: "",
    email: "",
    projectType: "Web Development (Frontend)",
    message: "",
  });

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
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
  }, [open, isSubmitting]);

  const accent = isKernel ? "#00ff88" : "#7dd3fc";

  const accentSoft = isKernel
    ? "rgba(0, 255, 136, 0.14)"
    : "rgba(125, 211, 252, 0.14)";

  const glowColor = isKernel
    ? "rgba(0, 255, 136, 0.28)"
    : "rgba(125, 211, 252, 0.26)";

  const handleOpen = () => {
    setSubmitted(false);
    setSubmitError("");
    setOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError("");

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from("contact_messages")
        .insert({
          name: form.name.trim(),
          email: form.email.trim(),
          project_type: form.projectType,
          message: form.message.trim(),
        });

      if (error) {
        console.error("Contact form submission failed:", error.message);
        setSubmitError(
          "We couldn't send your message. Please try again."
        );
        return;
      }

      setSubmitted(true);
    } catch (error) {
      console.error("Unexpected contact form error:", error);
      setSubmitError(
        "Something went wrong. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    if (isSubmitting) return;

    setForm({
      name: "",
      email: "",
      projectType: "Web Development (Frontend)",
      message: "",
    });

    setSubmitted(false);
    setSubmitError("");
    setOpen(false);
  };

  return (
    <section
      id="contact"
      className="relative w-full bg-transparent py-28 px-6 text-[#f5f5f5]"
    >
      {/* CTA Section */}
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
          onClick={() => {
            if (!isSubmitting) setOpen(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-3 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-3xl bg-[#0a0a0a] border border-white/15 p-5 sm:p-7 text-left shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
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
                onClick={() => {
                  if (!isSubmitting) setOpen(false);
                }}
                disabled={isSubmitting}
                aria-label="Close modal"
                className="cursor-pointer rounded-full border border-white/10 bg-white/5 p-2 text-neutral-300 transition-colors hover:border-white/25 hover:text-white disabled:opacity-40"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {submitted ? (
              <div className="py-7 text-center space-y-4">
                <CheckCircle2
                  className="mx-auto h-12 w-12"
                  style={{ color: accent }}
                />

                <div className="space-y-2">
                  <p className="text-lg font-semibold text-white">
                    Message sent successfully!
                  </p>

                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Thank you, {form.name}. Your message has been received.
                    I&apos;ll get back to you as soon as possible.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="cursor-pointer inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Name
                  </span>

                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }))
                    }
                    placeholder="Your name"
                    className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Email
                  </span>

                  <input
                    type="email"
                    required
                    minLength={5}
                    maxLength={254}
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        email: e.target.value,
                      }))
                    }
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Project Type
                  </span>

                  <select
                    required
                    value={form.projectType}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        projectType: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-[#111111] px-4 py-2.5 text-sm text-white outline-none transition-colors focus:border-white/30"
                  >
                    <option value="Web Development (Frontend)">
                      Web Development (Frontend)
                    </option>

                    <option value="Web Development (Backend)">
                      Web Development (Backend)
                    </option>

                    <option value="Web Development (Fullstack)">
                      Web Development (Fullstack)
                    </option>

                    <option value="Other Project">
                      Other Project
                    </option>
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-mono text-neutral-400">
                    Message
                  </span>

                  <textarea
                    required
                    minLength={5}
                    maxLength={5000}
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    placeholder="Tell me about your project or idea..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#111111] px-4 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition-colors focus:border-white/30"
                  />

                  <span className="block text-right text-[11px] text-neutral-500">
                    {form.message.length}/5000
                  </span>
                </label>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <span>{submitError}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    disabled={isSubmitting}
                    className="cursor-pointer rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium text-neutral-300 transition-colors hover:text-white disabled:opacity-40"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="slab-3d cursor-pointer inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                    style={{
                      borderRadius: "var(--radius-pill, 9999px)",
                      background: `linear-gradient(180deg, ${accentSoft} 0%, rgba(10, 10, 10, 0.92) 100%)`,
                      color: "#ffffff",
                      border: `1px solid ${accent}`,
                      boxShadow: `0 10px 26px -10px ${glowColor}, inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 3px 0 rgba(0, 0, 0, 0.85)`,
                    }}
                  >
                    <Send className="h-4 w-4" style={{ color: accent }} />

                    <span>
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </span>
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