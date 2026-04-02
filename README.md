# PulseBoard – Finance Dashboard UI

A clean, interactive finance dashboard built with Next.js App Router, TypeScript, shadcn/ui, Tailwind CSS, Recharts, and Zustand. It demonstrates summary metrics, visualizations, transactions with filters, role-based UI behavior, and insights.

## Features
- Dashboard overview with total balance, income, expenses, and net change cards
- Line chart for balance trend and donut chart for spending breakdown
- Transaction list with search, filter, and sort
- Role-based UI (Viewer vs Admin) with add/edit transaction dialog
- Insights section with highest spend, biggest transaction, and monthly shift
- Dark mode + localStorage persistence (transactions, role, theme preference)
- Responsive layout and empty states

## Tech Stack
- Next.js 14+ App Router
- TypeScript
- Tailwind CSS + shadcn/ui
- Recharts
- Zustand + localStorage persistence

## Getting Started
```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Project Structure
- `app/` – App Router pages and layout
- `components/` – UI and dashboard components
- `lib/` – State, mock data, analytics, and formatting helpers

## Notes
- All data is mock data stored on the frontend.
- Admin role enables add/edit UI for transactions.
- Theme toggle persists preference in localStorage.
