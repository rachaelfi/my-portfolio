"use client";

import { useEffect, useRef } from "react";

import { ACCENTS, THEMES, useTheme } from "./theme-provider";

/* ============================================================
   THEME UI — the panel that slides in from the left.


   ============================================================ */

type Props = {
  open: boolean;
  onClose: () => void;
};

export function ThemePanel({ open, onClose }: Props) {
  const { theme, accent, setTheme, setAccent } = useTheme();
  const panelRef = useRef<HTMLDivElement>(null);//This line creates a reference to the panel's DOM element, allowing us to manipulate it directly (focus management)

  useEffect(() => {
    if (!open) return;

    //Allow for Escape key to work
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    // Prevent the page from scrolling while the panel is open.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Move keyboard focus into the panel so tabbing continues here
    panelRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  // Nothing in the DOM when closed
  if (!open) return null;

  return (
    <>
      {/* Click outside to dismiss. Hidden from screen readers,
          which use Escape or the close button instead. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 animate-fade-in"
      />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Theme settings"
        tabIndex={-1}
        className="fixed top-0 left-0 z-50 h-dvh w-[min(300px,85vw)] overflow-y-auto border-r border-border bg-surface p-5 animate-slide-in-left"
      >
        {/* ---------- Header ---------- */}
        <div className="mb-7 flex items-center justify-between">
          <span className="text-[0.95rem] text-fg">
            <span className="text-accent">~/</span>theme
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close theme settings"
            className="cursor-pointer rounded-md px-2 py-1 text-muted transition-colors hover:bg-accent-soft hover:text-fg"
          >
            ✕
          </button>
        </div>

        {/* ---------- Flavor ----------
            Sets data-theme: background, text and border colors. */}
        <section className="mb-8">
          <h3 className="mb-3 text-[0.7rem] tracking-[0.14em] text-muted uppercase">
            Flavor
          </h3>

          <div className="flex flex-col gap-1">
            {THEMES.map((option) => {
              const isActive = option.id === theme;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTheme(option.id)}
                  // aria-pressed marks a toggle button's on/off state.
                  aria-pressed={isActive}
                  className={`cursor-pointer rounded-md px-2.5 py-2 text-left text-sm transition-colors ${
                    isActive
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* ---------- Accent ----------
            Sets data-accent: the ~, the cursor, the headers. */}
        <section className="mb-7">
          <h3 className="mb-3 text-[0.7rem] tracking-[0.14em] text-muted uppercase">
            Color
          </h3>

          <div className="grid grid-cols-7 gap-2">
            {ACCENTS.map((option) => {
              const isActive = option.id === accent;

              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setAccent(option.id)}
                  aria-pressed={isActive}
                  // title = hover tooltip, aria-label = accessible name,
                  // since the box has no text inside it.
                  title={option.label}
                  aria-label={option.label}
                  /* Color comes from the CURRENT flavor's variable, not
                     a fixed hex — so all 13 boxes repaint the moment
                     you switch flavor. */
                  style={{ background: `var(--ctp-${option.id})` }}
                  className={`aspect-square w-full cursor-pointer rounded-sm transition-transform hover:scale-110 ${
                    // Ring drawn outside the box (two stacked shadows)
                    // so the color underneath stays visible.
                    isActive
                      ? "shadow-[0_0_0_2px_var(--surface),0_0_0_3px_var(--accent)]"
                      : ""
                  }`}
                />
              );
            })}
          </div>
        </section>

        {/* ---------- Preview ---------- */}
        <div className="mb-4 flex items-center gap-px rounded-md border border-border bg-bg p-3 text-sm">
          <span className="text-[1.15rem] leading-none font-bold text-accent">
            ~
          </span>
          <span className="text-muted">/</span>
          <span>About/</span>
          <span className="ml-[0.15ch] inline-block h-[1.05em] w-[0.55ch] bg-accent align-text-bottom animate-blink" />
        </div>

        <p className="text-[0.7rem] text-muted">Saved to this browser.</p>
      </aside>
    </>
  );
}