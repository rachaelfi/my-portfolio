import type { Metadata } from "next";
import { IconBrandGithub, IconExternalLink } from "@tabler/icons-react";
 
export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built.",
};

/* ============================================================
   PROJECTS
   liveUrl and codeUrl are both optional. Leave one out and that
   link simply won't render, so a project with no deployed site
   still looks intentional.
   ============================================================ */

type Project = {
  title: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
};
 
const PROJECTS: Project[] = [
  {
    title: "Recipe App",
    description:
      "My recipe site/app",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind"],
    liveUrl: "https://google.com",
    codeUrl: "https://github.com/rachaelfi/",
  },
  {
    title: "Portfolio Site",
    description:
      "might as well include my portfolio site",
    stack: ["Next.js", "React", "Tailwind", "Vercel"],
    codeUrl: "https://github.com/rachaelfi/my-portfolio",
  },
  {
    title: "Alarm App",
    description:
      "because the iphone clock app sucks",
    stack: ["Python", "Flask", "SQLite"],
    liveUrl: "https://google.com",
    codeUrl: "https://github.com/rachaelfi/",
  },
  {
    title: "Photography Site",
    description:
      "description.",
    stack: ["Python", "Flask", "SQLite"],
    liveUrl: "https://google.com",
    codeUrl: "https://github.com/rachaelfi/",
  },
];
 
function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-border px-2 py-1 text-xs text-muted">
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    
      <div className="mx-auto max-w-5xl px-5 py-16">
      <h1 className="mb-10 text-4xl font-bold">Projects</h1>
 
      {/* One column on mobile, two from sm: up.
          items-stretch (the grid default) makes every card in a row
          the same height regardless of description length. */}
      <div className="grid gap-5 sm:grid-cols-2">
        {PROJECTS.map((project) => (
          /* `group` is what lets the links below react to hovering
             anywhere on the card, not just on themselves.
 
             flex flex-col + mt-auto on the footer pins the links to
             the bottom, so cards with short descriptions still line
             their links up with the tall ones. */
          <article
            key={project.title}
            className="group flex flex-col rounded-lg border border-border bg-surface/50 p-5 transition-colors hover:border-accent"
          >
            <h2 className="mb-2 text-lg font-bold">{project.title}</h2>
 
            <p className="mb-4 text-sm leading-relaxed text-fg">
              {project.description}
            </p>
 
            {/* mt-auto pushes everything from here down to the bottom
                of the card, filling any leftover space above it. */}
            <div className="mt-auto flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Tag key={tech} label={tech} />
              ))}
            </div>
 
            {/* ---------- The hover links ----------
                
                Why the mobile exception: there is no hover on a phone.
                If these only appeared on hover, touch users could never
                reach them. So they're always visible on small screens
                and hover-revealed on desktop.
 
                focus-within matters for the same reason on desktop —
                a keyboard user tabbing to the link would otherwise be
                focused on something they can't see. */}
            <div className="mt-4 flex items-center gap-4 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  <IconExternalLink size={16} stroke={1.5} aria-hidden="true" />
                  Visit Site
                </a>
              )}
 
              {project.codeUrl && (
                <a
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  <IconBrandGithub size={16} stroke={1.5} aria-hidden="true" />
                  View Code
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
