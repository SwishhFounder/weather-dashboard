# Weather Dashboard — Architecture

## Overview
A single-page, frontend-only weather dashboard built with **Next.js 15 (App Router)** and **Tailwind CSS**, consuming the free **wttr.in JSON API**. No backend, no auth, no environment variables.

---

## API Contract

**Endpoint:** `https://wttr.in/{city}?format=j1`
**Method:** GET (client-side fetch)
**Key fields used:**

```
current_condition[0]
  .temp_C / .temp_F
  .FeelsLikeC
  .humidity
  .windspeedKmph
  .winddir16Point
  .visibility
  .weatherDesc[0].value
  .weatherCode              ← maps to emoji icon

nearest_area[0]
  .areaName[0].value
  .country[0].value

weather[0..2]             ← 3-day forecast
  .date
  .maxtempC / .mintempC
  .hourly[4].weatherDesc[0].value
  .hourly[4].weatherCode
```

---

## File Structure

```
weather-dashboard/
├── app/
│   ├── layout.tsx          # root layout, font, bg
│   └── page.tsx            # orchestrates state + components
├── components/
│   ├── SearchBar.tsx       # city input + submit
│   ├── WeatherCard.tsx     # hero current-weather card
│   ├── StatsGrid.tsx       # feels-like, humidity, wind, visibility
│   ├── ForecastStrip.tsx   # 3-day forecast row
│   └── WeatherIcon.tsx     # emoji mapper by weatherCode
├── hooks/
│   └── useWeather.ts       # fetch + loading/error state
├── lib/
│   └── wttr.ts             # types + fetch helper
└── tailwind.config.ts
```

---

## Component Contracts

### `lib/wttr.ts`
- Export: `WttrResponse` type (typed subset of j1 response)
- Export: `async function fetchWeather(city: string): Promise<WttrResponse>`
- Throws on non-200; caller handles errors

### `hooks/useWeather.ts`
- `useWeather()` returns `{ data, loading, error, search(city) }`
- Internal state: `city`, `data`, `loading`, `error`
- On mount: no auto-fetch (wait for user input)

### `components/SearchBar.tsx`
- Props: `onSearch: (city: string) => void`, `loading: boolean`
- Controlled input; submits on Enter or button click
- Shows spinner in button when `loading`

### `components/WeatherIcon.tsx`
- Props: `code: string | number`, `size?: 'sm' | 'md' | 'lg'`
- Maps wttr.in weather codes → emoji
  - 113 → ☀️, 116 → ⛅, 119/122 → ☁️, 176/263/266 → 🌦️
  - 200/386/389 → ⛈️, 179/227/230 → 🌨️, 293..302 → 🌧️, default → 🌡️
- Returns a styled `<span>`

### `components/WeatherCard.tsx`
- Props: `data: WttrResponse`
- Displays: city name, country, condition description, WeatherIcon (lg), temp (°C), date
- Large hero-style card; centered layout

### `components/StatsGrid.tsx`
- Props: `current: WttrCurrentCondition`
- 2×2 grid: Feels Like, Humidity, Wind Speed + direction, Visibility
- Each cell: icon emoji + label + value

### `components/ForecastStrip.tsx`
- Props: `days: WttrWeatherDay[]`
- Horizontal 3-card strip: date, WeatherIcon (md), high/low temps
- Responsive: flex row, wraps on small screens

### `app/page.tsx`
- Composes all components
- Manages: `useWeather()` hook
- States: empty (prompt to search), loading (skeleton/spinner), error (message), data (full dashboard)

---

## Design System (Tailwind)

- **Background:** `bg-gradient-to-br from-slate-900 to-blue-950` (full viewport)
- **Cards:** `bg-white/10 backdrop-blur-md rounded-2xl border border-white/20`
- **Text:** white primary, `text-white/60` secondary
- **Accent:** `blue-400` for highlights
- **Font:** Inter (next/font/google)
- **Layout:** centered column, `max-w-xl mx-auto`, `min-h-screen flex flex-col items-center justify-center p-6`

---

## Error & Loading States

| State   | Behavior |
|---------|----------|
| Initial | Centered prompt: "Search for a city" |
| Loading | Spinner overlay on WeatherCard area |
| Error   | Red-tinted card: "City not found or network error" |
| Success | Full dashboard renders |

---

## Constraints

- No SSR data fetching — all `fetch()` calls in browser (client components where needed)
- No API key, no `.env`
- No external icon libraries — emoji only
- Tailwind only — no CSS modules or inline styles
- No test files required
- Target: single viewport, no scroll (fits on 1080p screen)

---

## Agent Responsibility Split

| Agent | Owns |
|-------|------|
| **Jeez** | Everything — scaffold, all types, hooks, layout, all components, page wiring |
| **Mo** | QA only — tsc, lint, build checks, runtime smoke test, code review |
| **Mary** | DevOps only — README, LICENSE, .gitignore, git init, push to GitHub |

**Build order:** Jeez → Mo (QA after build) → Mary (DevOps after QA passes)
