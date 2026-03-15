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
- `client/src/index.css` — Design tokens, CSS custom properties, global resets, `@keyframes spin` and `blink`
- `tailwind.config.ts` — Tailwind theme extending with Spydar fonts and shadcn colors
- `client/index.html` — Google Fonts loading (DM Mono, Cabinet Grotesk)
- `client/src/App.tsx` — Root app component with routing (wouter)
- `client/src/main.tsx` — Entry point
- `client/src/components/Sidebar.tsx` — Full dark sidebar (logo, credits, nav, recent sessions, user profile)
- `client/src/components/Topbar.tsx` — Dynamic page title bar with action buttons
- `client/src/components/ResultsCard.tsx` — Lead results table card (source badge, Filter/Export, scrollable table with Person/Email/Status columns)
- `client/src/pages/ChatPage.tsx` — Main chat page: welcome state, user/AI message bubbles with avatars, typing indicator, tool status rows, ResultsCard integration
- `server/routes.ts` — API routes
- `server/storage.ts` — Data storage interface
- `shared/schema.ts` — Shared data schemas (Drizzle + Zod)

## ChatPage Message System
- **UserBubble**: right-aligned, "AJ" gradient avatar, dark `#0F172A` bubble, `row-reverse` flex
- **AssistantBubble**: left-aligned, 🕷 spider emoji avatar, white bubble with border; supports `toolCalls` (spinner rows) and `resultsCard` below
- **TypingIndicator**: 3 dots with `blink` animation (staggered 0.2s delays), shown when `role === "thinking"`
- **ToolStatusRow**: spinner + "Running"/"Queued" label + DM Mono tool tag + domain; queued rows have `opacity: 0.55`
- **ResultsCard**: header with colored source badges per platform (LinkedIn/Maps/Website/etc.), scrollable table, person avatars with initials, email in DM Mono, status badges (Valid/Risky/Invalid/N/A), View ghost buttons

## Running
- `npm run dev` starts both the Express backend and Vite dev server
