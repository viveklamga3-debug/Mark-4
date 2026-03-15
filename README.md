# CLIENTLY

CLIENTLY is a free AdSense-monetized client portal for freelancers. It allows freelancers to manage projects, share files, send invoices, and collect feedback in one branded space.

## Features

- **Branded Portals**: Custom colors and logos for your client portal.
- **File Sharing**: Securely upload and share deliverables with clients.
- **Invoicing**: Generate and manage invoices.
- **Client Feedback**: Collect feedback directly on shared files.
- **100% Free**: Supported by unobtrusive AdSense ads shown only to the freelancer. Clients never see ads.

## Architecture

This application is built with:
- **Frontend**: React, Vite, Tailwind CSS, Radix UI, Framer Motion
- **Backend**: Express, tRPC
- **Database & Auth**: Supabase (PostgreSQL with Row Level Security)
- **Routing**: React Router

*Note: The user requested Next.js 14 (App Router), but to comply with the AI Studio environment constraints (which requires a single port 3000, Vite + Express full-stack setup, and specific build/start commands), the architecture was adapted to React + Express + Vite + tRPC while maintaining all requested features, routing, and database structures.*

## Setup

1. Copy `.env.example` to `.env` and fill in your Supabase and AdSense credentials.
2. Run the SQL migrations in `supabase/migrations/001_init.sql` in your Supabase project's SQL editor.
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`

## AdSense Rules

- Ads are shown on the dashboard, project sidebar, and marketing pages.
- Ads are **strictly blocked** on the `/share/*` routes (the public client portal).
- Set `VITE_ADSENSE_ENABLED="true"` in your `.env` to enable ads.

## Deployment

The application is configured to build and run in a Cloud Run container environment.
- Build: `npm run build`
- Start: `npm run start` (runs `node server.ts`)
