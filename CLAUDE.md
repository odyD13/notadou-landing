# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```sh
pnpm dev          # Start dev server at localhost:4321
pnpm build        # Build to ./dist/
pnpm preview      # Preview production build locally
pnpm astro check  # Type-check .astro files
```

Node >=22.12.0 required. Use `pnpm` as the package manager.

## Architecture

Minimal Astro 6 site (TypeScript strict mode). No framework integrations yet.

- `src/pages/` — file-based routing; each `.astro` or `.md` file becomes a route
- `src/components/` — conventional location for Astro/framework components (not yet created)
- `public/` — static assets served at root
