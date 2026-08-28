"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

// ThemePanel is the visible sidebar. ThemeProvider (the context it reads from) is wrapped around the app in layout.tsx.
import { ThemePanel } from "./theme-panel";
 
const menu_items = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
] as const;

const resume_url = "/resume.pdf";
//link_base is the shared tailwind classes for the menu items. link_active adds the underline for the active page
const link_base =
  "relative inline-flex items-center gap-1 rounded-md px-2.5 py-1.5 " +
  "text-sm text-muted transition-colors hover:bg-accent-soft hover:text-fg " +
  "cursor-pointer";
//active link styles
const link_active =
  "text-accent after:absolute after:inset-x-2.5 after:bottom-1 " +
  "after:h-px after:bg-accent after:content-['']";
// This will be used to display the URL or current path in the navbar, e.g. ~/About/
// function pathToDisplay(pathname: string): string {
//   const segments = pathname.split("/").filter(Boolean);//first split it. "/about".split("/") gives ["", "about"] and home page "/" gives ["", ""]: two empties and .filter(Boolean) drops those
//   if (segments.length === 0) return "";//if the segment length is 0, return an empty string, which will display as ~/

//   const pretty = segments.map((segment) => {
//     const match = menu_items.find((link) => link.href === `/${segment}`);//.map() transforms every item and returns a new array of same length. ["projects", "proj"] in, two prettified strings out
//     if (match) return match.label;
//     return segment.charAt(0).toUpperCase() + segment.slice(1);
//   });

//   // Trailing slash so the cursor sits after it: ~/About/▍
//   return pretty.join("/").toLowerCase() + "/";//can remove .toLowerCase()
// }

/*Simplified version shows the URL verbatim (lowercase)
  It doesn't prettify the segments, so /projects/abacus would display as ~/projects/abacus/ instead of ~/Projects/Abacus/
  It also doesn't handle the case where a segment isn't in menu_items, so it would display ~/projects/unknownsegment/ instead of ~/Projects/Unknownsegment/. 
  This is fine for my small portfolio site, but for larger site with many pages, use the more complex version above. */
function pathToDisplay(pathname: string): string {
  // "/about" -> ["", "about"] -> ["about"]
  // filter(Boolean) drops the empty strings that split() leaves
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0) return "";
  return segments.join("/") + "/";
} 

export default function Navbar() {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPath = pathToDisplay(pathname);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-surface/80 backdrop-blur-md">
        <nav
          className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5"
          aria-label="Main"
        >
          {/* ---------- LEFT: the terminal path ---------- */}
          <Link
            href="/"
            aria-label="Home"//The whole path is a link to home. aria-label overrides what a screen reader announces
            className="inline-flex items-center gap-px text-[0.95rem] text-fg no-underline"
          >
            <span
              aria-hidden="true"//aria-hidden hides it from screen readers
              className="text-[1.15rem] leading-none font-bold text-accent transition-colors"
            >
              ~
            </span>
            <span className="text-muted">/</span>
            <span className="tracking-[0.01em]">{currentPath}</span>

            {/*the caret is a blinking block that shows where the cursor is*/}
            <span
              aria-hidden="true"
              className="ml-[0.15ch] inline-block h-[1.05em] w-[0.55ch] bg-accent align-text-bottom animate-blink"
            />
          </Link>

          {/* ---------- RIGHT: the menu (hidden on mobile) ---------- */}
          <div className="hidden items-center gap-1 sm:flex">
            {menu_items.map((link) => {
              // Home is an exact match only. Everything else uses startsWith() so /projects/proj1 is active when the user is on /projects/proj1 
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(link.href + "/");

              return (
                <Link
                  key={link.href}//a key is required on mapped elements. React uses it to track which item is which across re-renders
                  href={link.href}
                  className={`${link_base} ${isActive ? link_active : ""}`}// A template literal lets us conditionally add the active class if isActive is true. Base class is always applied, active class is only applied if true and empty string if false
                  aria-current={isActive ? "page" : undefined} //This line tells the screen reader this link is the current page if isActive is true
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Resume is a plain <a>, not <Link> bc <Link> does client-side routing within your app, and a PDF leaves it. */}
            <a
              href={resume_url}
              target="_blank" //opens new tab
              rel="noopener noreferrer" //security best practice for external links. prevents the new page from accessing window.opener and potentially redirecting the original page to a malicious URL
              className={link_base} //same base styles as the other links
            >
              Resume
              <span aria-hidden="true" className="text-[0.99em] opacity-70">
                ↗ 
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            {/* Theme is a button, not a link — it changes UI state, not URL. */}
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}//the () => setSidebarOpen(true) is an arrow function that calls setSidebarOpen with true and onClick={setSidebarOpen(true)} would call setSidebarOpen immediately when the component renders creating a loop
              className={link_base}
              aria-haspopup="dialog"
              aria-expanded={sidebarOpen}
            >
              Theme
            </button>
          </div>

          {/* ---------- Mobile toggle ---------- */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="cursor-pointer rounded-md border border-border px-2.5 py-1.5 text-xs text-muted sm:hidden"
          >
            {mobileMenuOpen ? "esc" : "menu"}
          </button>
        </nav>

        {/* Same items, stacked, mobile only. */}
        {mobileMenuOpen && (
          <div
            id="mobile-menu"
            className="flex flex-col border-t border-border px-5 pt-2 pb-4 sm:hidden"
          >
            {menu_items.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-sm text-muted hover:text-accent"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={resume_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2.5 text-sm text-muted hover:text-accent"
            >
              Resume ↗
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setSidebarOpen(true);
              }}
              className="cursor-pointer py-2.5 text-left text-sm text-muted hover:text-accent"
            >
              Theme
            </button>
          </div>
        )}
      </header>
        
      <ThemePanel open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
    </>
  );
}