# portofolio — rallyz

Personal portfolio site for a software engineer: a warm-paper schematic
(brutalist-leaning) one-page site built with Next.js. Design direction lives
in `DESIGN.md`.

## Stack

- Next.js 16.4.6 (App Router, static prerender) + React 19 + TypeScript
- Tailwind CSS v4 (`@theme` tokens in `app/globals.css`)
- next-themes (light / dark / system), Motion, lucide-react icons
- pnpm (`packageManager: pnpm@12.26.0`)

## Installation

Prerequisites: Node.js 20+ and pnpm (via corepack: `corepack enable`).

```bash
pnpm install
```

## Usage

```bash
pnpm dev      # local development server on http://localhost:3000
pnpm lint     # ESLint
pnpm build    # production build (also type-checks)
pnpm start    # serve the production build
```

## Features

- Pixel boot gate: INITIALIZATION and NOW LOADING phases with segmented
  progress blocks, a cycling gradient loading-status label (English,
  Japanese, Indonesian), then READY with a glass START button (enters with
  music) and a borderless start-without-music text button; film grain and a
  stepped pixel landscape finish the frame. The lofi BGM is synthesized
  live with WebAudio (no audio files) and scaled from a header volume
  slider popover with eased fades
- Centered glass navbar pill with icon-only controls: globe language
  dropdown (two-phase fade-out/in switches, persisted), speaker volume
  slider popover (persisted), and a grouped palette theme panel with
  swatches (persisted via next-themes); theme changes cross-fade
- Scroll-driven project diagram: pastel schematic tiles step through how
  this site loads (browser, Next.js render, static delivery, paint)
- Three languages (English, Indonesian, Japanese) with a header switcher,
  starting in English on every visit
- Hero with anchor CTAs to `#projects` and `#contact`
- Projects section: this repository as a real, linked entry; a second slot is
  an explicitly labeled placeholder until a real project is added
- Expertise section (Next.js, React, TypeScript, Node.js, Laravel, MySQL)
- Contact section with a GitHub profile link; the public email line is a
  labeled placeholder until a public address is provided
- Light / dark / system theme toggle (44px target, visible focus ring,
  reduced-motion aware)
- Security headers from `next.config.ts` (CSP baseline, frame options,
  nosniff, referrer and permissions policies; HSTS in production)

## Project structure

```text
app/
  layout.tsx        root layout, fonts, metadata
  page.tsx          home page (header, hero, projects, expertise, contact, footer)
  globals.css       design tokens, Tailwind v4 theme mapping, base styles
components/
  layout/           Container, SectionHeading, EntryGate, LanguageSwitcher, SoundToggle, ProjectDiagram
  providers/        ThemeProvider, LanguageProvider, AudioProvider
  ui/               Button, Badge, ThemeToggle
lib/
  utils.ts          cn() class helper
  i18n.ts           en/id/ja dictionaries
  audio.ts          procedural WebAudio lofi engine
DESIGN.md           design direction and documented decisions
```

## Recent changes (2026-12-13)

- Fixed the antislop/unslop audit findings: hero CTAs are real anchors to real
  sections, theme toggle gained a focus ring and a 44px target, pointer cursor
  added globally, placeholder title replaced, Inter removed (system sans body),
  `transition-all` replaced with named properties, JS motion gated by
  `prefers-reduced-motion`, dead starter SVGs/tokens/variants removed, and
  `DESIGN.md` added.
- Security: `pnpm audit` reports no known vulnerabilities; security headers
  added and verified against the production server.
- Fixed a pre-existing lint error in ThemeToggle by replacing the
  effect-based mounted check with `useSyncExternalStore`.
- Added the entry gate with a lightweight cinematic settle and film grain,
  a synthesized lofi BGM with a with-sound / without-sound choice (mutable
  afterwards from the header), and English / Indonesian / Japanese UI
  strings with a persisted switcher. Light and dark themes are unchanged
  and both remain fully tokenized.
- Polished motion per the warm paper schematic recommendation: sticky header
  with scroll progress, film grain across the page, cross-fading theme
  changes, fading language switches, eased volume fades with +/- controls,
  and the scroll-driven pastel project diagram. Header controls moved into a
  centered glass pill with animated popovers for language, volume, and theme.
- Pixel + Ghibli overhaul: DotGothic16 display type and Zen Maru Gothic body,
  a Ghibli pastoral palette in both themes, the boot sequence described
  above, and square pixel controls throughout.
- Palette refined to black-blue, navy/blue, white/grey/cream, and old
  yellow, with the boot status label retyping character by character between
  English and Japanese every five seconds, a glitch-out pixel exit, and
  the gate frame held pure black.
