
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogIn,
  LogOut,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  Cpu,
  Globe,
  UserRound,
  ChevronDown,
} from "lucide-react";
import { useSystemMode, SystemMode } from "@/context/ModeContext";
import { createClient } from "@/lib/supabase/client";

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
  const { mode, setMode } = useSystemMode();

  const supabase = createClient();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [timeZone, setTimeZone] = useState("Asia/Colombo");
  const [locationLabel, setLocationLabel] = useState("Colombo, LK");
  const [timeText, setTimeText] = useState("");

  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  // Separate refs for desktop and mobile profile menus
  const desktopProfileMenuRef = useRef<HTMLDivElement>(null);
  const mobileProfileMenuRef = useRef<HTMLDivElement>(null);

  // Google Authentication State
  useEffect(() => {
    let mounted = true;

    const getCurrentUser = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Unable to get session:", error.message);
        return;
      }

      setUserEmail(data.session?.user?.email ?? null);
    };

    getCurrentUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);

      if (!session?.user) {
        setProfileMenuOpen(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  // Close Profile Dropdown When Clicking Outside
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target as Node;

      const isInsideDesktop =
        desktopProfileMenuRef.current?.contains(target);

      const isInsideMobile =
        mobileProfileMenuRef.current?.contains(target);

      if (!isInsideDesktop && !isInsideMobile) {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  // Google Sign In
  const handleSignIn = async () => {
    if (authLoading) return;

    setAuthLoading(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (error) {
        console.error("Google sign in failed:", error.message);
      }
    } catch (error) {
      console.error("Authentication error:", error);
    } finally {
      setAuthLoading(false);
    }
  };

  // Google Sign Out
  const handleSignOut = async () => {
    if (authLoading) return;

    setAuthLoading(true);

    try {
      const { error } = await supabase.auth.signOut({
        scope: "local",
      });

      if (error) {
        console.error("Sign out failed:", error.message);
        return;
      }

      // Immediately update Navbar UI
      setUserEmail(null);
      setProfileMenuOpen(false);
      setMobileOpen(false);

    } catch (error) {
      console.error("Sign out error:", error);
    } finally {
      setAuthLoading(false);
    }
  };

  // Detect User Location
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;

      if (tz) {
        setTimeZone(tz);
        setLocationLabel(formatLocationFromTimeZone(tz));
      }
    } catch {
      // Fallback stays Asia/Colombo
    }
  }, []);

  // Live Clock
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

    const timer = setInterval(updateClock, 1000);

    return () => clearInterval(timer);
  }, [timeZone]);

  // Close Menus on Navigation
  useEffect(() => {
    setMobileOpen(false);
    setProfileMenuOpen(false);
  }, [pathname]);

  // System Mode Switcher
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
              compact
                ? "px-2.5 py-1 text-[10px]"
                : "px-3.5 py-1.5 text-[11px]"
            }`}
            style={{
              borderRadius: "var(--radius-pill)",
              backgroundColor: active ? "var(--accent)" : "transparent",
              color: active
                ? "var(--accent-contrast)"
                : "var(--text-muted)",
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

  // Authentication Button / Profile Dropdown
  const AuthButton = ({ mobile = false }: { mobile?: boolean }) => (
    <div
      className="relative inline-flex"
      ref={mobile ? mobileProfileMenuRef : desktopProfileMenuRef}
    >
      {!userEmail ? (
        <button
          type="button"
          onClick={handleSignIn}
          disabled={authLoading}
          title="Sign in with Google"
          className={
            mobile
              ? "cursor-pointer slab-3d-elevated inline-flex items-center justify-center h-11 w-11 disabled:opacity-50"
              : "cursor-pointer slab-3d inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium whitespace-nowrap hover:brightness-110 active:translate-y-[1px] disabled:opacity-50"
          }
          style={{
            color: "var(--text-primary)",
            borderRadius: "var(--radius-pill)",
          }}
        >
          <LogIn className="h-4 w-4 opacity-80" />

          {!mobile && (
            <span>
              {authLoading ? "Please wait..." : "Sign In"}
            </span>
          )}
        </button>
      ) : (
        <>
          {/* Profile Icon */}
          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            disabled={authLoading}
            aria-label="Open account menu"
            aria-expanded={profileMenuOpen}
            title="Account menu"
            className={`cursor-pointer inline-flex items-center justify-center gap-2 transition-all hover:brightness-110 active:translate-y-[1px] disabled:opacity-50 ${
              mobile
                ? "slab-3d-elevated h-11 w-11"
                : "slab-3d px-3.5 py-2.5"
            }`}
            style={{
              color: "var(--text-primary)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <UserRound className="h-4 w-4" />

            {!mobile && (
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  profileMenuOpen ? "rotate-180" : ""
                }`}
              />
            )}
          </button>

          {/* Profile Dropdown */}
          {profileMenuOpen && (
            <div
              className="absolute right-0 top-full mt-3 w-64 slab-3d-elevated p-3 z-[60] animate-in fade-in slide-in-from-top-2 duration-200"
              style={{
                borderRadius: "var(--radius-card)",
                backgroundColor: "var(--surface-elevated)",
                border: "1px solid var(--border-subtle)",
                boxShadow: "0 16px 45px rgba(0,0,0,0.25)",
              }}
            >
              {/* Account Information */}
              <div className="flex items-center gap-3 px-2 py-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-contrast)",
                    borderRadius: "var(--radius-pill)",
                  }}
                >
                  <UserRound className="h-5 w-5" />
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "var(--text-muted)" }}
                  >
                    Signed in as
                  </p>

                  <p
                    className="text-sm font-medium truncate"
                    style={{ color: "var(--text-primary)" }}
                    title={userEmail}
                  >
                    {userEmail}
                  </p>
                </div>
              </div>

              <div
                className="my-2"
                style={{
                  borderTop: "1px solid var(--border-subtle)",
                }}
              />

              {/* Sign Out */}
              <button
                type="button"
                onClick={handleSignOut}
                disabled={authLoading}
                className="cursor-pointer flex w-full items-center gap-2.5 px-3 py-2.5 text-sm font-medium transition-colors hover:bg-white/10 disabled:opacity-50"
                style={{
                  color: "var(--text-primary)",
                  borderRadius: "var(--radius-lg)",
                }}
              >
                <LogOut
                  className="h-4 w-4"
                  style={{ color: "var(--accent)" }}
                />

                <span>
                  {authLoading ? "Signing out..." : "Sign Out"}
                </span>
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4 sm:px-6 [perspective:1200px]">
      <div className="mx-auto max-w-7xl flex items-center justify-between gap-3">

        {/* Main Navigation */}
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
            <Link
              href="/"
              className="cursor-pointer px-3 py-1.5 transition-colors"
              style={{
                color:
                  pathname === "/"
                    ? "var(--accent)"
                    : "var(--text-muted)",
              }}
            >
              Home
            </Link>

            <Link
              href="/portfolio"
              className="cursor-pointer px-3 py-1.5 hover:text-white transition-colors"
              style={{
                color: pathname.startsWith("/portfolio")
                  ? "var(--accent)"
                  : undefined,
              }}
            >
              Portfolio
            </Link>
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {/* Location + Live Clock */}
          <div
            className="hidden xl:inline-flex items-center gap-2 text-xs pr-1 whitespace-nowrap"
            style={{ color: "var(--text-muted)" }}
            title={timeZone}
          >
            <Globe
              className="h-3.5 w-3.5"
              style={{ color: "var(--accent)" }}
            />

            <span style={{ color: "var(--text-primary)" }}>
              {locationLabel}
            </span>

            <span className="opacity-45">•</span>

            <span className="tabular-nums">
              {timeText || "3:52:00 PM"}
            </span>
          </div>

          {/* Current System Mode */}
          <div
            className="hidden 2xl:flex items-center gap-1.5 text-xs pr-0.5"
            style={{ color: "var(--accent)" }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: "var(--accent)" }}
            />

            <span>
              {mode === "kernel" ? "KERNEL.3D" : "AMBIENT.3D"}
            </span>

            <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
          </div>

          <ModeSwitcher />

          <AuthButton />
        </div>

        {/* Mobile and Tablet Actions */}
        <div className="md:hidden flex items-center gap-2">
          <AuthButton mobile />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="cursor-pointer slab-3d-elevated inline-flex items-center justify-center h-11 w-11 overflow-hidden"
            style={{
              color: "var(--text-primary)",
              borderRadius: "var(--radius-pill)",
            }}
          >
            <span className="transition-transform duration-300 ease-out">
              {mobileOpen ? (
                <X className="h-5 w-5 rotate-90 transition-transform duration-300" />
              ) : (
                <Menu className="h-5 w-5 rotate-0 transition-transform duration-300" />
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Animated Mobile Navigation */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`md:hidden grid transition-[grid-template-rows,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          mobileOpen
            ? "grid-rows-[1fr] translate-y-0 scale-100 opacity-100"
            : "grid-rows-[0fr] -translate-y-2 scale-[0.98] opacity-0 pointer-events-none"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div
            className="slab-3d-elevated mt-2.5 p-4 space-y-3"
            style={{
              borderRadius: "var(--radius-card)",
            }}
          >
            {/* Location + Clock */}
            <div className="flex items-center justify-between px-3 py-2 text-xs rounded-lg bg-white/5">
              <span className="inline-flex items-center gap-1.5">
                <Globe
                  className="h-3.5 w-3.5"
                  style={{ color: "var(--accent)" }}
                />

                {locationLabel}
              </span>

              <span className="tabular-nums font-mono">
                {timeText || "3:52:00 PM"}
              </span>
            </div>

            {/* Navigation Links */}
            <div className="flex flex-col gap-1 text-sm">
              <Link
                href="/"
                className="cursor-pointer rounded-lg px-3 py-2.5 transition-colors duration-200 hover:bg-white/10"
              >
                Home
              </Link>

              <Link
                href="/portfolio"
                className="cursor-pointer rounded-lg px-3 py-2.5 transition-colors duration-200 hover:bg-white/10"
              >
                Portfolio
              </Link>
            </div>

            {/* Mobile Actions */}
            <div
              className="pt-3 flex items-center justify-between gap-2"
              style={{
                borderTop: "1px solid var(--border-subtle)",
              }}
            >
              <ModeSwitcher compact />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
