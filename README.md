# GitHub Story Tracker

Mobile-first web app that connects your GitHub account, summarizes coding progress for day/week/month, and generates a 9:16 story image for Instagram.

## Features

- GitHub sign-in through Supabase OAuth
- Activity windows: day, week, month
- Metrics: commits, PRs, merged PRs, reviews, streak, top repos, LOC estimate
- Story Composer with 3 templates:
  - Velocity
  - MinimalGrid
  - NeonCode
- PNG export at story-friendly aspect ratio (9:16)

## Tech Stack

- React + TypeScript + Vite
- Tailwind CSS
- Supabase Auth (`@supabase/supabase-js`)
- TanStack Query
- `html-to-image` for story export

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env file:

   ```bash
   cp .env.example .env
   ```

3. Fill in:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

4. In Supabase:
   - Enable GitHub provider under Auth -> Sign In / Providers
   - Create a GitHub OAuth app and use Supabase callback URL
   - Add your local app URL in redirect allow-list

5. Run:

   ```bash
   npm run dev
   ```

## Notes and Limitations

- Instagram Story posting is implemented as **download then manual upload** for V1.
- LOC values are estimated from pull request metadata and may not cover all commit histories.
- GitHub API rate limits apply; retry if rate-limited.
