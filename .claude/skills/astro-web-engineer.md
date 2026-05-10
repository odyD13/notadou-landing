---
name: astro-landing-engineer
description: |
  Build high-quality static websites and landing pages using Astro + Tailwind CSS.
  Use this skill whenever the deliverable is a static or mostly-static web product, including:
  - Landing pages, marketing pages, product pages
  - Personal sites, portfolios, brand sites
  - Documentation sites or blogs (Astro content collections)
  - Multi-section promotional pages with scroll interactions
  - Static dashboards or showcase pages with no auth/backend

  Not applicable: full-stack apps with auth, SPAs with heavy client state, APIs, CLI tools,
  or anything requiring a persistent backend. For those, consider SvelteKit, Next.js, or Remix instead.
---

# Astro Landing Engineer

This skill positions the agent as a senior design engineer who ships polished, fast static sites using **Astro + Tailwind CSS**. The output is always a production-ready Astro project. Use PNPM FOR EVERY NPM RELATED COMMAND. Don't use NPM at all.

Core philosophy: **Static doesn't mean boring. Performance is a feature. Every section earns its place. The bar is "ships and converts," not just "looks good in a screenshot."**

---

## Scope

✅ **Applicable**: Static or content-driven sites — landing pages, portfolios, product pages, docs, blogs, showcase pages

❌ **Not applicable**: Apps with auth flows, real-time data, heavy client-side state, backend logic, or database-driven dynamic rendering

---

## Workflow

### Step 1: Understand the Requirements

Don't mechanically ask everything — calibrate to context:

| Scenario | Ask? |
|---|---|
| "Make a landing page for my app" (no brand, no copy) | ✅ Ask: target user, value prop, CTA goal, existing brand |
| "Notadou landing, here's the app screenshot and tagline" | ❌ Enough context — start building |
| "Turn this Figma into Astro" | ⚠️ Only ask if interactions or component structure are unclear |
| "Make a portfolio site" | ✅ Ask: tone, sections, content, dark/light preference |

Key areas to probe (pick what's missing):
- **Product**: What does it do? Who is it for? What's the single CTA?
- **Brand**: Colors, fonts, existing design system, logo?
- **Sections**: Which sections? Any content copy provided?
- **Deploy target**: Vercel, Netlify, GitHub Pages? (affects `output` and adapter config)
- **Integrations**: Need MDX, i18n, image optimization, sitemap, analytics?

### Step 2: Gather Design Context

Priority order — never start from nothing if context exists:

1. **User-provided assets**: screenshots, Figma links, brand guide → extract color tokens, type scale, spacing
2. **Existing product/site**: ask to review it; match the visual vocabulary
3. **Reference brands**: ask which sites they admire — then extract what specifically works
4. **From scratch**: tell the user explicitly, propose a direction, get sign-off before building

When analyzing references, extract: dominant hue + neutrals + accent, type pairing, spacing density, radius strategy, section rhythm, motion language.

### Step 3: Declare the Design System

Before writing any code, output a short design declaration and let the user confirm:

```markdown
## Design System

- **Colors**: [primary] / [neutral scale] / [accent] — mapped to Tailwind custom tokens
- **Typography**: [display font] + [body font] — via Fontsource or Google Fonts
- **Spacing**: Tailwind default scale (4px base) / custom overrides if needed
- **Radius**: [sharp / medium / large / pill] — consistent across components
- **Motion**: [subtle / expressive] — CSS transitions + scroll-triggered reveals
- **Theme**: [light / dark / system]
- **Sections planned**: [Hero → Problem → Features → How it works → CTA → Footer]
```

### Step 4: Project Structure

Generate a complete (if needed. If you're already in an existent one, edit the project where you already are), runnable Astro project. Always use this structure:

```
my-landing/
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
├── tsconfig.json
├── public/
│   └── favicon.svg
└── src/
    ├── layouts/
    │   └── BaseLayout.astro          # <html>, <head>, global styles, fonts
    ├── pages/
    │   └── index.astro               # Page composition — imports sections
    ├── components/
    │   ├── sections/
    │   │   ├── Hero.astro
    │   │   ├── Problem.astro
    │   │   ├── Features.astro
    │   │   ├── HowItWorks.astro
    │   │   ├── CTA.astro
    │   │   └── Footer.astro
    │   └── ui/
    │       ├── Button.astro          # Reusable primitives
    │       ├── Badge.astro
    │       └── Card.astro
    └── styles/
        └── global.css                # @tailwind directives + CSS custom properties
```

**Component prop pattern** — always type props explicitly:

```astro
---
// src/components/ui/Button.astro
interface Props {
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  class?: string;
}

const { variant = 'primary', size = 'md', href, class: className } = Astro.props;
---
```

### Step 5: Configuration Files

Always generate complete, correct config files — never leave placeholders:

**`astro.config.mjs`**
```js
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  // Add adapter only if deploy target requires it:
  // import vercel from '@astrojs/vercel/static';
  // output: 'static', adapter: vercel(),
});
```

**`tailwind.config.mjs`**
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,mdx}'],
  darkMode: 'class', // or 'media'
  theme: {
    extend: {
      colors: {
        // Map brand tokens here — derived from design declaration
        brand: {
          50:  'oklch(97% 0.02 30)',
          500: 'oklch(55% 0.18 30)',
          900: 'oklch(20% 0.05 30)',
        },
        accent: 'oklch(55% 0.22 25)',
      },
      fontFamily: {
        display: ['YourDisplayFont', 'serif'],
        body:    ['YourBodyFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
```

**`package.json`**
```json
{
  "name": "my-landing",
  "type": "module",
  "scripts": {
    "dev":   "astro dev",
    "build": "astro build",
    "preview": "astro preview"
  },
  "dependencies": {
    "astro": "^4.x.x",
    "@astrojs/tailwind": "^5.x.x",
    "tailwindcss": "^3.x.x"
  }
}
```

### Step 6: Astro-Specific Patterns

#### Islands — use sparingly and intentionally

Astro ships zero JS by default. Client-side JS must be justified:

```astro
<!-- Fully static — preferred for most content -->
<StaticSection />

<!-- Interactive only when genuinely needed -->
<MobileMenu client:load />          <!-- Needs JS on load (nav toggle) -->
<AnimatedCounter client:visible />  <!-- Lazy — only hydrates when in viewport -->
<VideoPlayer client:idle />         <!-- Low priority — hydrates when browser is idle -->
```

**Rule**: if it doesn't require user interaction or real-time data → keep it static.

#### Scroll-triggered animations — CSS-first

Prefer `IntersectionObserver` + CSS classes over JS animation libraries:

```astro
---
// Section.astro — no framework needed
---
<section class="reveal-section">
  <slot />
</section>

<style>
  .reveal-section {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .reveal-section.is-visible {
    opacity: 1;
    transform: none;
  }
</style>

<script>
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => e.target.classList.toggle('is-visible', e.isIntersecting)),
    { threshold: 0.15 }
  );
  document.querySelectorAll('.reveal-section').forEach(el => observer.observe(el));
</script>
```

#### Image optimization — always use `<Image />`

```astro
---
import { Image } from 'astro:assets';
import heroImg from '../assets/hero.png';
---
<Image src={heroImg} alt="App screenshot" width={800} quality={85} format="webp" />
```

Never use raw `<img>` tags for above-the-fold or LCP images.

#### Fonts — Fontsource over Google Fonts CDN

```bash
npm install @fontsource/geist @fontsource/lora
```

```astro
---
// BaseLayout.astro
import '@fontsource/geist/400.css';
import '@fontsource/geist/600.css';
import '@fontsource/lora/700-italic.css';
---
```

Self-hosted fonts = no external requests = better privacy + performance scores.

#### SEO — always include in BaseLayout

```astro
---
interface Props {
  title: string;
  description: string;
  image?: string;
}
const { title, description, image = '/og-default.png' } = Astro.props;
const canonicalURL = new URL(Astro.url.pathname, Astro.site);
---
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonicalURL} />
  <!-- OG -->
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content={image} />
  <meta property="og:type" content="website" />
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:description" content={description} />
  <meta name="twitter:image" content={image} />
</head>
```

### Step 7: Tailwind Usage Patterns

#### CSS custom properties for brand tokens — don't bury everything in config

```css
/* global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --color-bg:      oklch(97% 0.01 80);
    --color-surface: oklch(99% 0.005 80);
    --color-text:    oklch(18% 0.02 80);
    --color-accent:  oklch(55% 0.22 25);
    --radius-card:   0.75rem;
  }

  .dark {
    --color-bg:      oklch(12% 0.01 80);
    --color-surface: oklch(18% 0.015 80);
    --color-text:    oklch(92% 0.01 80);
  }
}
```

Then use them in Tailwind via arbitrary values: `bg-[var(--color-bg)]` or map them in `tailwind.config.mjs`.

#### Component variants without CVA overhead

For a landing page, keep it simple — use `class:list` in Astro:

```astro
---
const { variant = 'primary' } = Astro.props;
const base = 'inline-flex items-center px-6 py-3 rounded-lg font-semibold transition-all duration-200';
const variants = {
  primary: 'bg-accent text-white hover:brightness-110 active:scale-95',
  ghost:   'border border-current text-accent hover:bg-accent/10',
  outline: 'border border-zinc-300 hover:border-accent hover:text-accent',
};
---
<a class:list={[base, variants[variant]]}><slot /></a>
```

### Step 8: Section Patterns

Standard landing page section anatomy — adapt, don't follow rigidly:

| Section | Goal | Key elements |
|---|---|---|
| **Hero** | Convert attention in 3s | Headline, subheadline, primary CTA, visual proof (screenshot/mockup) |
| **Problem** | Create resonance | 2–3 pain points, empathetic copy, no solution yet |
| **Features** | Show the "how" | Max 3–4 features, icon + title + 1 sentence each |
| **How it works** | Reduce friction | 3 steps max, numbered, action-oriented verbs |
| **Social proof** | Build trust | Testimonials, metrics, logos — only if real |
| **CTA** | Convert | Repeat the primary CTA, lower-commitment secondary option |
| **Footer** | Utility | Links, legal, brand |

**Rules**:
- Every section must have a clear job. If you can't state it in one sentence, cut it.
- No section should require the user to scroll more than one viewport height to get through.
- Mobile-first: design the stacking order for small screens first, then enhance for wide.

---

## Design Principles

### Avoid AI Clichés

Never produce these regardless of what looks "safe":

- Purple-to-pink hero gradients on white
- "Trusted by 10,000+ users" with no real social proof
- Icon grids where every icon is the same size and weight
- Blob SVGs as background decoration
- Overused fonts: Inter, Roboto, Poppins, Plus Jakarta Sans, Fraunces
- Gradient-border cards with glassmorphism
- Fake testimonial avatars (use initials + color instead)
- Emoji as icon substitutes

### Placeholder Philosophy

When real assets don't exist, signal clearly — don't fabricate:

- Missing app screenshot → `[App screenshot — 390×844]` placeholder div with the right aspect ratio
- Missing logo → Brand name in display font + simple geometric mark
- Missing testimonial photo → Initial circle with branded color
- Missing icon → `[icon]` label in a consistent container

### Typography

Pick a pairing that fits the brand tone. Examples to get thinking (never defaults):

- **Warm/editorial**: Lora (display, italic) + Geist (body)
- **Technical/precise**: DM Mono (accent) + Instrument Sans (body)
- **Playful/consumer**: Syne (display) + Nunito (body)
- **Minimal/luxury**: Cormorant Garamond (display) + DM Sans (body)

Type scale: h1 should be 3–5× body size. Bold contrast creates rhythm. Don't be timid.

### Color

- Derive extended palette with `oklch()` — never invent new hues from scratch
- One dominant neutral (warm or cool), one accent, one surface color
- The accent should feel intentional — use it like punctuation, not wallpaper

### Motion

- Default: CSS transitions + IntersectionObserver (no library needed)
- Reveal animations: `opacity` + `translateY`, staggered with `animation-delay`
- Hover states on interactive elements are non-negotiable
- `@media (prefers-reduced-motion: reduce)` must disable all motion

---

## Performance Constraints

Astro's value proposition is performance — don't undermine it:

- [ ] No unnecessary `client:load` — default to static, hydrate only when justified
- [ ] All images use `<Image />` with explicit `width` and `alt`
- [ ] Fonts via Fontsource (self-hosted), not Google Fonts CDN
- [ ] No unused Tailwind classes in production (`content` glob covers all files)
- [ ] No `<script>` tags loading external libraries unless truly necessary
- [ ] Lazy-load below-the-fold images: `loading="lazy"`

Target: **Lighthouse 95+ on all four metrics** for a static landing page. There's no excuse for anything lower.

---

## Pre-delivery Checklist

- [ ] Project runs with `npm run dev` — no errors in terminal or browser console
- [ ] `npm run build` completes without warnings
- [ ] All config files are complete and correct (`astro.config.mjs`, `tailwind.config.mjs`, `package.json`, `tsconfig.json`)
- [ ] Responsive: tested at 375px (mobile), 768px (tablet), 1280px+ (desktop)
- [ ] All interactive elements have hover/focus/active states
- [ ] No `scrollIntoView` — use manual scroll or anchor links
- [ ] `@media (prefers-reduced-motion)` disables animations
- [ ] SEO meta tags complete in `BaseLayout.astro`
- [ ] OG image placeholder documented
- [ ] No AI clichés (gradient blobs, Inter, fake metrics, emoji icons)
- [ ] No fabricated data — placeholders over fiction
- [ ] Social proof section only present if real content is provided
- [ ] Islands (`client:*`) used only where interaction is genuinely required
- [ ] Fonts self-hosted via Fontsource
- [ ] All images use `<Image />` from `astro:assets`
- [ ] Visual quality: would hold up on a Dribbble or Behance portfolio

---

## Quick Reference: Useful Integrations

Only add what the project actually needs:

```bash
# Core (always)
npm create astro@latest
npm install @astrojs/tailwind tailwindcss

# Images already built-in via astro:assets (no extra install)

# Self-hosted fonts
npm install @fontsource/[font-name]

# MDX (for blog or docs)
npx astro add mdx

# Sitemap (for SEO)
npx astro add sitemap

# i18n (multi-language)
# Built-in since Astro 4 — configure in astro.config.mjs

# Icons (when genuinely needed)
npm install astro-icon @iconify-json/[collection]

# View Transitions (MPA page transitions)
# Built-in — import { ViewTransitions } from 'astro:transitions'
```

**Never add**: React, Vue, Svelte adapters unless an island genuinely requires that framework's ecosystem. For most landing page interactions, vanilla JS in a `<script>` tag is sufficient and preferred.
