
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type SystemMode = "ambient" | "kernel";

type ModeContextType = {
  mode: SystemMode;
  setMode: (mode: SystemMode) => void;
  toggleMode: () => void;
  inspectorOpen: boolean;
  setInspectorOpen: (open: boolean) => void;
};

const ModeContext = createContext<ModeContextType | undefined>(undefined);

const STORAGE_KEY = "kaushalya-system-mode";

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<SystemMode>("ambient");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const applyMode = useCallback((nextMode: SystemMode) => {
    document.documentElement.dataset.mode = nextMode;
  }, []);

  const setMode = useCallback(
    (nextMode: SystemMode) => {
      if (nextMode === mode) return;

      document.documentElement.dataset.mode = nextMode;
      document.documentElement.classList.add("mode-transitioning");

      setModeState(nextMode);

      try {
        localStorage.setItem(STORAGE_KEY, nextMode);
      } catch {
        // Continue even if localStorage is unavailable.
      }

      window.setTimeout(() => {
        document.documentElement.classList.remove("mode-transitioning");
      }, 320);
    },
    [mode]
  );

  const toggleMode = useCallback(() => {
    setMode(mode === "ambient" ? "kernel" : "ambient");
  }, [mode, setMode]);

  // Load saved theme preference
  useEffect(() => {
    let initial: SystemMode = "ambient";

    try {
      const savedMode = localStorage.getItem(STORAGE_KEY);

      if (savedMode === "ambient" || savedMode === "kernel") {
        initial = savedMode;
      }
    } catch {
      initial = "ambient";
    }

    setModeState(initial);
    applyMode(initial);
    setIsReady(true);
  }, [applyMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;

      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.tagName === "SELECT" ||
        target?.isContentEditable;

      if (isTyping) return;

      // Ctrl / Cmd + K: Open command inspector
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setInspectorOpen((current) => !current);
      }

      // Alt + M: Toggle theme
      if (event.altKey && event.key.toLowerCase() === "m") {
        event.preventDefault();
        toggleMode();
      }

      // Escape: Close inspector
      if (event.key === "Escape") {
        setInspectorOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [toggleMode]);

  return (
    <ModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        inspectorOpen,
        setInspectorOpen,
      }}
    >
      {children}

      {/* Theme transition overlay */}
      <div
        aria-hidden="true"
        className="mode-transition-overlay pointer-events-none fixed inset-0 z-[9998]"
      />
    </ModeContext.Provider>
  );
}

export function useSystemMode() {
  const context = useContext(ModeContext);

  if (!context) {
    throw new Error(
      "useSystemMode must be used inside a ModeProvider"
    );
  }

  return context;
}
