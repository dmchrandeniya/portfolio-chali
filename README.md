# Oshan — Portfolio

A minimal, editorial-style portfolio built with Next.js 16, React 19, and Tailwind CSS v4.

## Stack

- **Next.js 16.2.4** with App Router
- **React 19.2.4**
- **TypeScript** (strict)
- **Tailwind CSS v4** with `@theme` tokens
- **Framer Motion** for subtle scroll-reveal animations
- **next-themes** for light/dark toggle
- **lucide-react** for icons

## Getting started

```bash
pnpm install   # or npm install / yarn
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  layout.tsx              Root layout (theme + nav + footer)
  page.tsx                Homepage composing all sections
  globals.css             Tailwind v4 theme tokens + base styles
  work/[slug]/page.tsx    Dynamic case study pages

components/
  nav.tsx                 Sticky top navigation
  footer.tsx              Footer with social links
  theme-provider.tsx      next-themes wrapper
  sections/
    hero.tsx              Hero with tagline + status pill
    about.tsx             Bio + highlight stats
    work.tsx              Project list (Stripe/Linear style)
    skills.tsx            Capability groups with tag pills
    experience.tsx        Timeline of roles
    contact.tsx           Form + email + socials
  ui/
    reveal.tsx            Framer Motion scroll-reveal wrapper
    section-header.tsx    Reusable section header
    theme-toggle.tsx      Light/dark mode toggle

lib/
  content.ts              All copy: bio, projects, experience, skills
  utils.ts                cn() class merge helper
```

## Customizing your content

All site content lives in **`lib/content.ts`** — bio, projects, experience, skills, and social links.
Edit that one file to change everything visible on the site.

To add a project, append to the `projects` array. The case study page is generated automatically
via the dynamic route at `app/work/[slug]/page.tsx`.

## Theming

Colors are defined as oklch CSS variables in `app/globals.css` under the `@theme` block (light)
and `.dark` block (dark). Adjust the accent hue by changing `--color-accent`.

## Deploying

Deploys cleanly to Vercel — push to GitHub, import the repo, done.

```bash
pnpm build
```
