# Spydar

## Overview
Spydar is a web application built with React, TypeScript, and Tailwind CSS on a fullstack JavaScript template.

## Architecture
- **Frontend**: React + TypeScript + Tailwind CSS + shadcn/ui components
- **Backend**: Express.js
- **Routing**: wouter (client-side)
- **State Management**: TanStack React Query
- **Styling**: Tailwind CSS with custom design tokens

## Design System
- **Primary Font**: Cabinet Grotesk (sans-serif) — headings and body text
- **Mono Font**: DM Mono — code and monospace elements
- **Color Palette**: Custom CSS variables defined in `client/src/index.css`:
  - `--bg`, `--surface`, `--surface2` — background layers
  - `--text`, `--text2`, `--text3` — text hierarchy
  - `--accent`, `--accent-bg`, `--accent-dim` — accent/brand colors
  - `--spider` — dark spider-themed color
  - Status colors: `--green`, `--amber`, `--red`, `--purple` with `-bg` variants
- shadcn component variables use HSL format and are namespaced (e.g., `--border-shadcn`, `--accent-shadcn`) to avoid conflicts with Spydar's custom properties

## Key Files
- `client/src/index.css` — Design tokens, CSS custom properties, global resets
- `tailwind.config.ts` — Tailwind theme extending with Spydar fonts and shadcn colors
- `client/index.html` — Google Fonts loading (DM Mono, Cabinet Grotesk)
- `client/src/App.tsx` — Root app component with routing (wouter)
- `client/src/main.tsx` — Entry point
- `server/routes.ts` — API routes
- `server/storage.ts` — Data storage interface
- `shared/schema.ts` — Shared data schemas (Drizzle + Zod)

## Running
- `npm run dev` starts both the Express backend and Vite dev server
