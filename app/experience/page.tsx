
"use client";
import type { Metadata } from "next";

import { IconChevronDown, IconTag } from "@tabler/icons-react";

const SKILLS = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "C++/C#", "Python", "Java", "SQL"],
  },
  {
    category: "Frontend",
    items: ["Angular", "React", "Next.js", "Tailwind CSS", "HTML", "CSS"],
  },
  {
    category: "Backend & Data",
    items: ["ASP.NET","Microsoft SQL Server", "Node.js", "PostgreSQL", "REST APIs"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Visual Studio", "Postman",  "Figma", "VS Code"],
  },
];
 
const JOBS = [
  {
    title: "Full Stack Web Developer",
    company: "R.R. Donnelley & Sons",
    url: "https://www.rrd.com/",
    start: "June 2022",
    end: "September 2025", 
    description:
      "Developed and maintained an enterprise-scale document/print management web application, contributing to features that process millions of documents annually while working with both legacy ASP.NET and modern Angular codebases. Collaborated with cross-functional teams to implement new features, optimize performance, and ensure a seamless user experience. Implemented access control to validate client permissions and prevent unauthorized access to beta features, resulting in zero security incidents related to unauthorized feature access over 1+ years",
    tools: ["Angular", "TypeScript", "ASP.NET", "Microsoft SQL Server", "Git", "Postman", "visual Studio"],
  },
  {
    title: "Network Technician",
    company: "Lyman Communications",
    url: "https://www.lymancom.com/",
    start: "May 2020",
    end: "September 2021",
    description:
      "Set up fiber-speed internet in remote locations, primarily incident command locations. Created and maintained Wi-Fi networks with the use of satellite and microwave radios. Communicated daily with administrators and led a group of 3 or 4 other technicians at an incident out of state.",
    tools: ["Ethernet Cabling", "Satellite Communications", "Microwave Radios", "Network Configuration", "Team Leadership"],
  },
  {
    title: "Database Web Reporter",
    company: "Utah State University",
    start: "February 2020",
    end: "June 2020",
    description:
      "Created and ran reports from the alumni & donor database using various tools including Crystal Reports, MS Access, MS Excel, and SQL.",
    tools: ["MS Access", "MS Excel", "SQL", "Crystal Reports"],
  },
];
 
/* ------------------------------------------------------------
   A small reusable tag. Used for both skills and tools so they
   stay visually consistent.
------------------------------------------------------------ */
function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-md border border-border px-2 py-1 text-xs text-muted">
      {label}
    </span>
  );
}
 
export default function Experience() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      {/* ================= SKILLS ================= */}
      <section className="mb-20">
        <h1 className="mb-8 text-4xl font-bold">Skills</h1>
 
        <div className="flex flex-col gap-6">
          {SKILLS.map((group) => (
            <div key={group.category}>
              <h2 className="mb-3 text-[0.7rem] tracking-[0.14em] text-muted uppercase">
                {group.category}
              </h2>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Tag key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
 
      {/* ================= EXPERIENCE ================= */}
      <section>
        <h1 className="mb-8 text-4xl font-bold">Experience</h1>
 
        <div className="flex flex-col gap-3">
          {JOBS.map((job, index) => (
            /* <details> is a real HTML element that opens and closes
               with no JavaScript at all
 
               `group` lets the chevron below react to the parent's
               open state via group-open:.

               Adding open attribute before className adds it to .map() so every job get it 
               but we want it to depend on the position which means grabbing the index, so we pass the position as a second aargument
               so (job) becomes (job, index) and open becomes open={index === 0}, which is true only for the first item
               In JSX, an attribute with no value means true. So open is shorthand for open={true}, applied to all of them. */
            <details
              key={job.title + job.company}
              open={index === 0}
              className="group rounded-lg border border-border bg-surface/50 transition-colors open:bg-surface"
            >
              {/* <summary> is the always-visible clickable header.
                  list-none + the webkit rule remove the browser's
                  default triangle marker so we can use our own. */}
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
                <div>
                  <h3 className="text-base font-bold">{job.title}</h3>
 
                  <p className="mt-0.5 text-sm text-accent">
                    @{job.url ? (
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        className="hover:underline"
                      >
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </p>
 
                  <p className="mt-1 text-xs text-muted">
                    {job.start} — {job.end}
                  </p>
                </div>
 
                {/* group-open: applies when the parent <details> is
                    open, so the chevron flips to point up.
                    aria-hidden because <summary> already announces
                    its own expanded/collapsed state. */}
                <IconChevronDown
                  size={18}
                  stroke={1.5}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-muted transition-transform group-open:rotate-180"
                />
              </summary>
 
              {/* Everything below only shows when open.
                  pt-0 because the summary above already has padding. */}
              <div className="px-4 pt-0 pb-4">
                <p className="mb-4 text-sm leading-relaxed text-fg">
                  {job.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  <IconTag size={18} stroke={1.5} />
                  {job.tools.map((tool) => (
                    <Tag key={tool} label={tool} />
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}