# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm start              # Expo dev server (all platforms)
npm run web            # Web dev server only
npm run android        # Android emulator
npm run ios            # iOS simulator

# Production web build
npm run build:web      # Generates sitemap + exports static web bundle to dist/
```

No test runner or linter is configured.

## Architecture Overview

YardWise is a **soil intelligence / lawn care SaaS** — a single React Native + Expo codebase that targets web as its primary deployment (static export to Netlify).

**Core stack:**
- **Expo ~54** with **Expo Router ~6** (file-based routing, equivalent to Next.js App Router)
- **React Native + React Native Web** — all UI is RN `StyleSheet.create()`, no Tailwind/CSS-in-JS
- **TypeScript** strict mode, path alias `@/*` → repo root
- No Redux/Zustand — state is local `useState` + two global Contexts

**Backend:** Separate REST API (`EXPO_PUBLIC_API_URL`, defaults to `https://api.getyardwise.com/v1`). No backend code in this repo.

**Deployment:** Static web export → Netlify with SPA redirect (`/* → /index.html`).

## Routing Structure

Expo Router uses the `app/` directory for file-system routes:

- `app/_layout.tsx` — Root layout: wraps everything in `AuthProvider`, `ThemeProvider`, renders `NavBar` + analytics init
- `app/+html.tsx` — Web HTML shell with GA4, Meta Pixel, font preloads, and meta tags
- `app/(protected)/_layout.tsx` — Auth guard: redirects unauthenticated users to `/login`, shows spinner while hydrating
- `app/(landing)/` — Route group for A/B test landing variants

## Key Patterns

### Auth
- Passwordless only: magic link + OAuth (Google, Microsoft)
- JWT access + refresh tokens stored in `localStorage` (web) — see `src/auth/`
- `AuthContext` (`src/auth/AuthContext.tsx`) holds `user`, `accessToken`, `status` (`hydrating | refreshing | authenticated | unauthenticated`)
- `src/services/protectedApi.ts` — Axios instance with Bearer token injection + auto-retry on 401 with token refresh
- Single-flight refresh lock prevents race conditions; cross-tab sync via `storage` event

### 3-Step Recommendation Flow (`app/recommendation.tsx`)
1. **`questions`** — multi-step quiz via `QuestionController`
2. **`building`** — API call → cache write (`src/services/recommendationCache.ts`) → attempted account save
3. **`results`** — tabbed report (`RecommendationTabs`); auth modal shown if user is not logged in when trying to save

### Theme System
All design tokens live in `src/theme/` — colors, spacing (7-stop scale), typography. Access via `useContext(ThemeContext)` which returns the full `theme` object. Never hardcode colors or spacing values outside the theme.

### Content Helpers
`src/components/recommendation/helpers/` contains pure functions (e.g., `resolveNutrientsCopy.ts`, `grassInterpretation.ts`) that map raw API response fields to display copy. Keep business logic here, not inside components.

### Analytics
Three parallel services: GA4 (`src/services/analytics/analytics.ts`), Microsoft Clarity (`clarity.ts`), Meta Pixel (`meta.ts`). All are no-ops if `localStorage.getItem('internal_user')` is set. Track events here before shipping new user flows.

### Monetization
Constants are in-line in `app/pricing.tsx` and `src/services/creditApi.ts`:
- `$9` one-time Pro Report ("tripwire")
- `$15/month` subscription
- `$1` first-month upgrade price (unlocked after purchasing a Pro Report)
Checkout = redirect to Stripe-hosted URL returned by the backend.

## Environment Variables

| Variable | Purpose |
|---|---|
| `EXPO_PUBLIC_API_URL` | Backend API base URL |
| `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps/Places |
| `EXPO_PUBLIC_GA_MEASUREMENT_ID` | GA4 measurement ID |
| `EXPO_PUBLIC_CLARITY_ID` | Microsoft Clarity project ID |

`EXPO_PUBLIC_*` variables are bundled into the client at build time. The `.env` file must exist locally for the Google Maps key to be injected via `app.config.ts`.
