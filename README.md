Rachael Park — Portfolio

A terminal-inspired personal site. The navbar renders the current route as a shell path (~/projects/) with a blinking cursor, and a slide-out panel lets users recolor the entire site from a Catppuccin palette. Inspiration came from jasoncameron.dev and cade.codes.

Live at [remember to add domain]

Framework: Next.js
Language: TypeScript
UI: React
Styling: Tailwind CSS
Icons: @tabler/icons-react
Font: JetBrains Mono via next/font
Forms: Formspree
Hosting: Vercel


Dependencies
npm install @tabler/icons-react
Everything else ships with create-next-app. Tailwind v4 needs no tailwind.config.js — theme configuration lives in app/globals.css under @theme.

Only contact-form.tsx, navbar.tsx, theme-provider.tsx, and theme-panel.tsx are client components. Every page is a server component, so the pages themselves ship no JavaScript.

Credits

Color palette: Catppuccin (MIT). Icons: Tabler Icons (MIT). Navbar concept inspired by jasoncameron.dev; experience and project layouts inspired by cade.codes.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


