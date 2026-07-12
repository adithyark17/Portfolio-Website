# adithyarajesh — Builder's Terminal

Personal portfolio of **Adithya Rajesh** — software engineer building payments
infrastructure, AI tooling, and developer experience products.

Dark, mono, code-flavored. The signature interaction is the **⌘K command
palette** that jumps between the five facets: `> build`, `> ship`, `> tell`,
`> stage`, `> off-hours`.

## Stack

- [Next.js](https://nextjs.org) (App Router, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) — reveals, count-ups, magnetic buttons
- [Lenis](https://lenis.darkroom.engineering) — smooth scroll
- JetBrains Mono + Inter via `next/font`

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All copy lives in [`lib/data.ts`](lib/data.ts) — hero words, stats, projects,
experience, client work, and links. Components never hard-code copy.

Before going live:

1. Update the LinkedIn URL in `lib/data.ts` (marked `TODO`).
2. Drop your resume PDF into `public/Adithya_Rajesh_Resume.pdf` (or change the
   path in `lib/data.ts`).

## Accessibility

Full keyboard support (palette included: focus trap, arrow keys, esc, focus
restore), semantic landmarks, visible focus rings, and complete
`prefers-reduced-motion` handling — static hero word, no smooth scroll,
no custom cursor, instant reveals.

## Deploy

Built for [Vercel](https://vercel.com) — import the repo and deploy; no
configuration needed.
