"use client"; 

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

/* ============================================================
   THIS FILE IS THE CONTEXT, NOT THE UI.
   It holds the current theme/accent and writes them to <html>.
   
   ============================================================ */

export const THEMES = [
  { id: "latte", label: "Latte" },
  { id: "frappe", label: "Frappé" },
  { id: "macchiato", label: "Macchiato" },
  { id: "mocha", label: "Mocha" },
] as const;

/* Accents carry no hex. Each flavor defines its own version of
   every color name in globals.css, so the sidebar reads the
   swatch color from var(--ctp-{id}) at render time — which is
   why the swatches recolor themselves when you switch flavor. */
export const ACCENTS = [
  { id: "rosewater", label: "Rosewater" },
  { id: "flamingo", label: "Flamingo" },
  { id: "pink", label: "Pink" },
  { id: "mauve", label: "Mauve" },
  { id: "red", label: "Red" },
  { id: "maroon", label: "Maroon" },
  { id: "peach", label: "Peach" },
  { id: "yellow", label: "Yellow" },
  { id: "green", label: "Green" },
  { id: "teal", label: "Teal" },
  { id: "sky", label: "Sky" },
  { id: "blue", label: "Blue" },
  { id: "lavender", label: "Lavender" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];
export type AccentId = (typeof ACCENTS)[number]["id"];

const DEFAULT_THEME: ThemeId = "mocha";
const DEFAULT_ACCENT: AccentId = "mauve";

export const THEME_KEY = "site-theme";
export const ACCENT_KEY = "site-accent";

const CHANGE_EVENT = "site-theme-change";


function subscribe(onStoreChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    window.removeEventListener(CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

/* Read a saved value, falling back to the default if it's missing or
   isn't one of our options (someone edited it by hand, or you removed
   a theme that a visitor had selected).

   try/catch because localStorage throws in private-mode Safari and
   when cookies are blocked. */
function readStored<T extends string>(
  key: string,
  options: readonly { id: string }[],
  fallback: T
): T {
  try {
    const value = localStorage.getItem(key);
    if (value && options.some((option) => option.id === value)) {
      return value as T;
    }
  } catch {
    /* storage unavailable — use the fallback */
  }
  return fallback;
}

function writeStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable — the choice just won't persist */
  }
  // Tell every useSyncExternalStore subscriber in this tab to re-read.
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

type ThemeContextValue = {
  theme: ThemeId;
  accent: AccentId;
  setTheme: (t: ThemeId) => void;
  setAccent: (a: AccentId) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {

  const theme = useSyncExternalStore(
    subscribe,
    () => readStored(THEME_KEY, THEMES, DEFAULT_THEME),
    () => DEFAULT_THEME
  );

  const accent = useSyncExternalStore(
    subscribe,
    () => readStored(ACCENT_KEY, ACCENTS, DEFAULT_ACCENT),
    () => DEFAULT_ACCENT
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
  }, [accent]);

  // Writing to storage fires CHANGE_EVENT, which makes
  // useSyncExternalStore re-read and re-render. No setState anywhere.
  const setTheme = useCallback((next: ThemeId) => {
    writeStored(THEME_KEY, next);
  }, []);

  const setAccent = useCallback((next: AccentId) => {
    writeStored(ACCENT_KEY, next);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, accent, setTheme, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Read or change the current theme from any client component. */
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }
  return ctx;
}