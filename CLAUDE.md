# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project

Single-page landing for Gold Lion Painting Inc's custom carpentry and fine finish carpentry service in Sarasota and Manatee County, FL. Built from the `goldpainting` boilerplate (same stack, tokens and components). English copy for a US audience. Next.js 16.5 App Router (Turbopack, Cache Components, Partial Prefetching, typed routes, React Compiler), React 19, Tailwind CSS 4, npm.

- Copy source of truth: the client's "Gold Lion Landing Page Text & SEO" PDF, kept verbatim in `src/app/content/carpentryContent.ts`. One H1 only.
- City names and "INTERLINK" labels resolve to verified pages on the main site via `src/app/content/interlinks.ts`; labels without a page render as plain text. Never invent pages, reviews, warranty or BBB claims.
- `siteConfig.allowIndexing` is `false` while this is a client preview (`robots.ts` disallows all, metadata `noindex`). Flip it only when the client approves the launch domain.
- Images live in `public/carpentry/*.webp`, converted from the client's originals in `recursos/` (git-ignored). Do not use the Facebook ad screenshots in `recursos/` (another company's work).

## Commands

- `npm run dev` — dev server (port 3010 via `.claude/launch.json`)
- `npm run check` — oxlint + typecheck
- `npm run format:write` — oxfmt

## Extra high-risk areas

- `src/app/api/estimate/route.ts` (public form with photo uploads, sends email through SMTP). Env vars: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `PASS` (defined in `src/env.ts`). Without them the route answers 503.
