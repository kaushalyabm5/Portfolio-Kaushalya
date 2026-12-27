
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

export type SystemMode = "ambient" | "kernel";

interface ModeContextValue {
  mode: SystemMode;
  setMode: (mode: SystemMode) => void;
  toggleMode: () => void;
  isTransitioning: boolean;
  inspectorOpen: boolean;
  setInspectorOpen: (open: boolean) => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);
const STORAGE_KEY = "kaushalya-system-mode";

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SystemMode>("kernel");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [inspectorOpen, setInspectorOpen] = useState(false);

  const applyModeToDom = useCallback((nextMode: SystemMode) => {
    document.documentElement.dataset.mode = nextMode;

    try {
      window.localStorage.setItem(STORAGE_KEY, nextMode);
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    let initial: SystemMode = "kernel";

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);

      if (saved === "ambient" || saved === "kernel") {
        initial = saved;
      }
    } catch {
      // ignore storage errors
    }

    setModeState(initial);
    applyModeToDom(initial);
  }, [applyModeToDom]);

  const setMode = useCallback(
    (nextMode: SystemMode) => {
      if (nextMode === mode) return;

      setIsTransitioning(true);

      setTimeout(() => {
        setModeState(nextMode);
        applyModeToDom(nextMode);
      }, 130);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 320);
    },
    [mode, applyModeToDom]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "ambient" ? "kernel" : "ambient");
  }, [mode, setMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setInspectorOpen((prev) => !prev);
      } else if (e.altKey && e.key.toLowerCase() === "m") {
        e.preventDefault();
        toggleMode();
      } else if (e.key === "Escape") {
        setInspectorOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleMode]);

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        isTransitioning,
        inspectorOpen,
        setInspectorOpen,
      }}
    >
      {children}

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[55] transition-opacity duration-200"
        style={{
          opacity: isTransitioning ? 0.55 : 0,
          background:
            mode === "kernel"
              ? "radial-gradient(circle at center, rgba(0,255,136,0.12), #020304 75%)"
              : "radial-gradient(circle at center, rgba(125,211,252,0.14), #07080c 75%)",
        }}
      />
    </ModeContext.Provider>
  );
}

export function useSystemMode() {
  const ctx = useContext(ModeContext);

  if (!ctx) {
    throw new Error("useSystemMode must be used inside ModeProvider");
  }

  return ctx;
}
