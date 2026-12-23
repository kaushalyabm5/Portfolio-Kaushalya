"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  LogIn,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Cpu,
  Globe,
} from "lucide-react";
import { useSystemMode, SystemMode } from "@/context/ModeContext";

function formatLocationFromTimeZone(tz: string): string {
  const known: Record<string, string> = {
    "Asia/Colombo": "Colombo, LK",
    "Europe/London": "London, UK",
    "America/New_York": "New York, US",
    "America/Los_Angeles": "Los Angeles, US",
    "America/Chicago": "Chicago, US",
    "America/Toronto": "Toronto, CA",
    "Asia/Tokyo": "Tokyo, JP",
    "Asia/Singapore": "Singapore, SG",
    "Asia/Dubai": "Dubai, AE",
    "Europe/Berlin": "Berlin, DE",
    "Europe/Zurich": "Zurich, CH",
    "Europe/Amsterdam": "Amsterdam, NL",
    "Australia/Sydney": "Sydney, AU",
  };
  if (known[tz]) return known[tz];
  const part = tz.split("/").pop() || tz;
  return part.replace(/_/g, " ");
}

export default function Navbar() {
  const pathname = usePathname();
  const { mode, setMode, setInspectorOpen } = useSystemMode();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const [timeZone, setTimeZone] = useState("Asia/Colombo");
  const [locationLabel, setLocationLabel] = useState("Colombo, LK");
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz) {
        setTimeZone(tz);
        setLocationLabel(formatLocationFromTimeZone(tz));
      }
    } catch {
      // fallback stays Asia/Colombo
    }
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      try {
        setTimeText(
          now.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit",
            timeZone,
          })
        );
      } catch {
        setTimeText(
          now.toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit",
            second: "2-digit",
          })
        );
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1_000);
    return () => clearInterval(timer);
  }, [timeZone]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  const ModeSwitcher = ({ compact = false }: { compact?: boolean }) => (
    <div
      role="group"
      aria-label="System Mode"
      className="slab-3d flex items-center p-1 gap-0.5"
      style={{ borderRadius: "var(--radius-pill)" }}
    >
      {(["ambient", "kernel"] as SystemMode[]).map((item) => {
        const active = mode === item;
        return (
          <button
            key={item}
            type="button"
            onClick={() => setMode(item)}
            aria-pressed={active}
            className={`cursor-pointer inline-flex items-center gap-1.5 font-medium uppercase tracking-wider transition-all active:translate-y-[1px] ${
              compact ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-[11px]"
            }`}
            style={{
              borderRadius: "var(--radius-pill)",
              backgroundColor: active ? "var(--accent)" : "transparent",
              color: active ? "var(--accent-contrast)" : "var(--text-muted)",
              boxShadow: active
                ? "0 6px 18px -4px var(--glow-color), inset 0 1px 0 rgba(255,255,255,0.45)"
                : "inset 0 1px 3px rgba(0,0,0,0.45)",
            }}
          >
            {item === "ambient" ? (
              <Sparkles className="h-3 w-3" />
            ) : (
              <Cpu className="h-3 w-3" />
            )}
            <span>{item}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 [perspective:1200px]">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">
        <nav
          aria-label="Primary Navigation"
          className="slab-3d flex items-center px-3.5 py-2"
          style={{ borderRadius: "var(--radius-pill)" }}
        >
          <Link
            href="/"
            className="cursor-pointer flex items-center gap-2 pr-3.5 font-semibold tracking-tight text-sm sm:text-base whitespace-nowrap"
            style={{ color: "var(--text-primary)" }}
          >
            <span
              className="inline-flex h-6 w-6 items-center justify-center text-[11px] font-bold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "var(--radius-pill)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
              }}
            >
              K
            </span>
            <span>Kaushalya</span>
          </Link>

          <span
            className="hidden lg:block h-5 w-px mr-3.5"
            style={{ backgroundColor: "var(--border-subtle)" }}
          />

          <div
            className="hidden lg:flex items-center gap-1 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setServicesOpen((prev) => !prev);
                  setMoreOpen(false);
                }}
                className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 hover:text-white transition-colors"
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {servicesOpen && (
                <div
                  className="slab-3d-elevated absolute left-0 mt-3 w-52 p-1.5"
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <Link
                    href="/portfolio"
                    className="cursor-pointer block px-3 py-2 text-xs hover:bg-white/10"
                  >
                    Web Engineering
                  </Link>
                  <Link
                    href="/portfolio"
                    className="cursor-pointer block px-3 py-2 text-xs hover:bg-white/10"
                  >
                    Spatial &amp; AI UI Systems
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/portfolio"
              className="cursor-pointer px-3 py-1.5 transition-colors"
              style={{
                color:
                  pathname === "/portfolio"
                    ? "var(--accent)"
                    : "var(--text-muted)",
              }}
            >
              Works
            </Link>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMoreOpen((prev) => !prev);
                  setServicesOpen(false);
                }}
                className="cursor-pointer inline-flex items-center gap-1 px-3 py-1.5 hover:text-white transition-colors"
              >
                <span>Notes</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    moreOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {moreOpen && (
                <div
                  className="slab-3d-elevated absolute left-0 mt-3 w-44 p-1.5"
                  style={{ borderRadius: "var(--radius-card)" }}
                >
                  <Link
                    href="/#about"
                    className="cursor-pointer block px-3 py-2 text-xs hover:bg-white/10"
                  >
                    About
                  </Link>
                  <Link
                    href="/#stack"
                    className="cursor-pointer block px-3 py-2 text-xs hover:bg-white/10"
                  >
                    Stack
                  </Link>
                </div>
              )}
            </div>

            <Link
              href="/#faq"
              className="cursor-pointer px-3 py-1.5 hover:text-white transition-colors"
            >
              FAQ
            </Link>
          </div>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {/* Auto Location + Live Seconds Time (Read-only) */}
          <div
            className="hidden xl:inline-flex items-center gap-2 text-xs pr-1 whitespace-nowrap"
            style={{ color: "var(--text-muted)" }}
            title={timeZone}
          >
            <Globe className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
            <span style={{ color: "var(--text-primary)" }}>{locationLabel}</span>
            <span className="opacity-45">•</span>
            <span className="tabular-nums">{timeText || "3:52:00 PM"}</span>
          </div>

          <div
            className="hidden 2xl:flex items-center gap-1.5 text-xs pr-0.5"
            style={{ color: "var(--accent)" }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span>{mode === "kernel" ? "KERNEL.3D" : "AMBIENT.3D"}</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
          </div>

          <ModeSwitcher />

          <Link
            href="/login"
            className="cursor-pointer slab-3d inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap hover:brightness-110 active:translate-y-[1px]"
            style={{
              color: "var(--text-primary)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <LogIn className="h-4 w-4 opacity-80" />
            <span>Sign in</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
          className="cursor-pointer slab-3d-elevated md:hidden inline-flex items-center justify-center h-11 w-11"
          style={{
            color: "var(--text-primary)",
            borderRadius: "var(--radius-pill)",
          }}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          className="slab-3d-elevated md:hidden mx-auto mt-2.5 max-w-7xl p-4 space-y-3"
          style={{ borderRadius: "var(--radius-card)" }}
        >
          <div className="flex items-center justify-between px-3 py-2 text-xs rounded-lg bg-white/5">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
              {locationLabel}
            </span>
            <span className="tabular-nums font-mono">{timeText || "3:52:00 PM"}</span>
          </div>

          <div className="flex flex-col gap-1 text-sm">
            <Link
              href="/portfolio"
              className="cursor-pointer px-3 py-2.5 hover:bg-white/10"
            >
              Works / Portfolio
            </Link>
            <Link
              href="/#about"
              className="cursor-pointer px-3 py-2.5 hover:bg-white/10"
            >
              About
            </Link>
            <Link
              href="/#faq"
              className="cursor-pointer px-3 py-2.5 hover:bg-white/10"
            >
              FAQ
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setInspectorOpen(true);
              }}
              className="cursor-pointer flex items-center justify-between px-3 py-2.5 text-left hover:bg-white/10"
            >
              <span>Command Inspector</span>
              <span className="font-mono text-xs opacity-70">⌘K</span>
            </button>
          </div>

          <div
            className="pt-3 flex items-center justify-between gap-2"
            style={{ borderTop: "1px solid var(--border-subtle)" }}
          >
            <ModeSwitcher compact />
            <Link
              href="/login"
              className="cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-contrast)",
                borderRadius: "var(--radius-pill)",
              }}
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>Sign in</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}