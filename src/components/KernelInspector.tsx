"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  X,
  Terminal,
  Sparkles,
  Cpu,
  ArrowUpRight,
  LogIn,
  Search,
} from "lucide-react";
import { useSystemMode } from "@/context/ModeContext";

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  action: () => void;
}

export default function KernelInspector() {
  const router = useRouter();
  const { mode, setMode, inspectorOpen, setInspectorOpen } = useSystemMode();

  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(
    () => [
      {
        id: "home",
        label: "Go to Home",
        hint: "/",
        keywords: "home hero landing main",
        action: () => router.push("/"),
      },
      {
        id: "portfolio",
        label: "Open Portfolio / Works",
        hint: "/portfolio",
        keywords: "portfolio works projects alfred avenor vivid",
        action: () => router.push("/portfolio"),
      },
      {
        id: "about",
        label: "Jump to About",
        hint: "/#about",
        keywords: "about bio profile",
        action: () => router.push("/#about"),
      },
      {
        id: "stack",
        label: "Jump to Tech Stack",
        hint: "/#stack",
        keywords: "stack nextjs typescript tailwind tools",
        action: () => router.push("/#stack"),
      },
      {
        id: "faq",
        label: "Jump to FAQ",
        hint: "/#faq",
        keywords: "faq questions help",
        action: () => router.push("/#faq"),
      },
      {
        id: "login",
        label: "Sign in / Account",
        hint: "/login",
        keywords: "login sign in auth account",
        action: () => router.push("/login"),
      },
      {
        id: "ambient",
        label: "Switch to Ambient Mode",
        hint: "MODE",
        keywords: "ambient mode theme poppins luxury",
        action: () => setMode("ambient"),
      },
      {
        id: "kernel",
        label: "Switch to Kernel Mode",
        hint: "MODE",
        keywords: "kernel mode theme mono terminal",
        action: () => setMode("kernel"),
      },
    ],
    [router, setMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInspectorOpen((prev) => !prev);
      } else if (e.key === "Escape" && inspectorOpen) {
        setInspectorOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [inspectorOpen, setInspectorOpen]);

  useEffect(() => {
    if (inspectorOpen) {
      setQuery("");
      setSelectedIndex(0);
      const t = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(t);
    }
  }, [inspectorOpen]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!inspectorOpen) return null;

  const runCommand = (item: CommandItem) => {
    setInspectorOpen(false);
    item.action();
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-start justify-center pt-24 px-4 bg-black/70 backdrop-blur-sm"
      onClick={() => setInspectorOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command Inspector"
        className="slab-3d-elevated w-full max-w-lg overflow-hidden"
        style={{ borderRadius: "var(--radius-card)" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-4 py-3 text-xs font-mono uppercase tracking-wider"
          style={{
            borderBottom: "1px solid var(--border-subtle)",
            color: "var(--text-muted)",
          }}
        >
          <span className="inline-flex items-center gap-2">
            <Terminal className="h-4 w-4" style={{ color: "var(--accent)" }} />
            <span>SYS.INSPECTOR // {mode.toUpperCase()}</span>
          </span>
          <button
            type="button"
            onClick={() => setInspectorOpen(false)}
            aria-label="Close command inspector"
            className="cursor-pointer p-1 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Search / Command Input */}
        <div
          className="flex items-center gap-2.5 px-4 py-3"
          style={{ borderBottom: "1px solid var(--border-subtle)" }}
        >
          <Search className="h-4 w-4 shrink-0" style={{ color: "var(--accent)" }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length ? (prev + 1) % filtered.length : 0
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((prev) =>
                  filtered.length
                    ? (prev - 1 + filtered.length) % filtered.length
                    : 0
                );
              } else if (e.key === "Enter" && filtered[selectedIndex]) {
                e.preventDefault();
                runCommand(filtered[selectedIndex]);
              }
            }}
            placeholder="Type a command, page, or mode..."
            className="w-full bg-transparent text-sm outline-none placeholder:opacity-50"
            style={{ color: "var(--text-primary)" }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="cursor-pointer text-[11px] font-mono opacity-70 hover:opacity-100"
            >
              CLR
            </button>
          )}
        </div>

        {/* Results */}
        <div className="max-h-72 overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <div
              className="px-3 py-8 text-center text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              No matching commands for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => runCommand(item)}
                  className="cursor-pointer w-full flex items-center justify-between px-3 py-2.5 text-sm text-left transition-colors"
                  style={{
                    borderRadius: "var(--radius-pill)",
                    backgroundColor: active
                      ? "rgba(255,255,255,0.09)"
                      : "transparent",
                    color: active ? "var(--text-primary)" : "var(--text-muted)",
                  }}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {item.id === "ambient" && (
                      <Sparkles className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                    )}
                    {item.id === "kernel" && (
                      <Cpu className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                    )}
                    {item.id === "login" && (
                      <LogIn className="h-3.5 w-3.5" style={{ color: "var(--accent)" }} />
                    )}
                    <span>{item.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono opacity-75">
                    <span>{item.hint}</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between px-4 py-2 text-[11px] font-mono"
          style={{
            borderTop: "1px solid var(--border-subtle)",
            color: "var(--text-muted)",
          }}
        >
          <span>↑↓ navigate · Enter run</span>
          <span>Esc close</span>
        </div>
      </div>
    </div>
  );
}