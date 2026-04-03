# Task: Weather Dashboard — Jeez (Build Everything)

## Your Role
You are building the **entire weather dashboard** — scaffold, data layer, all components, and pages. You own 100% of the code.

---

## Step 1: Project Scaffold

```bash
npx create-next-app@latest weather-dashboard \
  --typescript --tailwind --app --no-src-dir --no-git \
  --import-alias "@/*"
cd weather-dashboard
```

Delete boilerplate from `app/page.tsx` and `app/globals.css` (keep only Tailwind directives).

---

## Step 2: `lib/wttr.ts` — Types + Fetch Helper

```ts
export interface WttrWeatherDesc { value: string }
export interface WttrCurrentCondition {
  temp_C: string
  FeelsLikeC: string
  humidity: string
  windspeedKmph: string
  winddir16Point: string
  visibility: string
  weatherDesc: WttrWeatherDesc[]
  weatherCode: string
}
export interface WttrWeatherDay {
  date: string
  maxtempC: string
  mintempC: string
  hourly: Array<{
    weatherDesc: WttrWeatherDesc[]
    weatherCode: string
  }>
}
export interface WttrAreaName { value: string }
export interface WttrNearestArea {
  areaName: WttrAreaName[]
  country: WttrAreaName[]
}
export interface WttrResponse {
  current_condition: WttrCurrentCondition[]
  weather: WttrWeatherDay[]
  nearest_area: WttrNearestArea[]
}

export async function fetchWeather(city: string): Promise<WttrResponse> {
  const res = await fetch(`https://wttr.in/${encodeURIComponent(city)}?format=j1`)
  if (!res.ok) throw new Error(`Failed to fetch weather for "${city}"`)
  return res.json()
}
```

---

## Step 3: `hooks/useWeather.ts`

```ts
'use client'
import { useState } from 'react'
import { fetchWeather, WttrResponse } from '@/lib/wttr'

interface UseWeatherReturn {
  data: WttrResponse | null
  loading: boolean
  error: string | null
  search: (city: string) => Promise<void>
}

export function useWeather(): UseWeatherReturn {
  const [data, setData] = useState<WttrResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function search(city: string) {
    if (!city.trim()) return
    setLoading(true)
    setError(null)
    try {
      const result = await fetchWeather(city)
      setData(result)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  return { data, loading, error, search }
}
```

---

## Step 4: `app/layout.tsx`

- Use `next/font/google` to load **Inter**
- `<html lang="en">`, `<body>` with:
  - `className={inter.className}`
  - `bg-gradient-to-br from-slate-900 to-blue-950 min-h-screen`
- Include `<meta name="description" content="Weather Dashboard" />`

---

## Step 5: `components/WeatherIcon.tsx`

```
Props:
  code: string | number
  size?: 'sm' | 'md' | 'lg'
```

Size map: `sm → text-2xl`, `md → text-4xl`, `lg → text-7xl`

Weather code → emoji:
```
113           → ☀️
116           → ⛅
119, 122      → ☁️
143           → 🌫️
176, 263, 266 → 🌦️
179, 227, 230 → 🌨️
200, 386, 389 → ⛈️
293–308       → 🌧️
311–320       → 🌨️
323–335       → ❄️
default       → 🌡️
```

Return: `<span className={sizeClass} role="img" aria-label={description}>{emoji}</span>`

---

## Step 6: `components/SearchBar.tsx`

```
Props:
  onSearch: (city: string) => void
  loading: boolean
```

- `'use client'`
- Controlled input, submit on Enter or button click
- Input Tailwind: `bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-blue-400 flex-1`
- Button: shows "Search" normally, `⏳` when `loading`, `disabled={loading}`
- Button Tailwind: `bg-blue-500 hover:bg-blue-400 disabled:opacity-50 text-white rounded-xl px-5 py-3 font-semibold transition`
- Wrapper: `flex gap-3 w-full`

---

## Step 7: `components/WeatherCard.tsx`

```
Props:
  data: WttrResponse
```

- `'use client'`
- Extracts `current_condition[0]` and `nearest_area[0]`
- Displays (centered, hero):
  - City name + country
  - `<WeatherIcon code={current.weatherCode} size="lg" />`
  - `{current.temp_C}°C` — `text-6xl font-thin text-white`
  - Condition description — `text-white/70 text-lg`
  - Today's date formatted as "Friday, Apr 3"
- Card: `bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 text-center w-full`

---

## Step 8: `components/StatsGrid.tsx`

```
Props:
  current: WttrCurrentCondition
```

2×2 grid (`grid grid-cols-2 gap-3 w-full`):

| Icon | Label | Value |
|------|-------|-------|
| 🌡️ | Feels Like | `{current.FeelsLikeC}°C` |
| 💧 | Humidity | `{current.humidity}%` |
| 💨 | Wind | `{current.windspeedKmph} km/h {current.winddir16Point}` |
| 👁️ | Visibility | `{current.visibility} km` |

Each cell: `bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 flex flex-col gap-1`
- Icon: `text-2xl`
- Label: `text-white/50 text-xs uppercase tracking-wide`
- Value: `text-white font-semibold text-lg`

---

## Step 9: `components/ForecastStrip.tsx`

```
Props:
  days: WttrWeatherDay[]
```

Horizontal strip (`flex gap-3 w-full overflow-x-auto`):

Per day (3 total):
- Date: parse `"2026-04-03"` → display `"Fri 3 Apr"`
- `<WeatherIcon code={day.hourly[4]?.weatherCode ?? '113'} size="md" />`
- High: `{day.maxtempC}°` — `text-white font-semibold`
- Low: `{day.mintempC}°` — `text-white/50`

Each card: `bg-white/10 backdrop-blur-md rounded-xl border border-white/20 p-4 flex flex-col items-center gap-2 flex-1`

---

## Step 10: `app/page.tsx`

```tsx
'use client'
```

Uses `useWeather()`. Layout: `flex flex-col items-center justify-center min-h-screen p-6 gap-6`

Inner wrapper: `<div className="w-full max-w-xl flex flex-col gap-4">`

| State | Render |
|-------|--------|
| initial | SearchBar + `"🌤️ Search for a city to see weather"` prompt |
| loading | SearchBar + centered spinner (`animate-spin border-4 border-blue-400 border-t-transparent rounded-full w-12 h-12 mx-auto`) |
| error | SearchBar + `bg-red-500/20 border border-red-400/30 rounded-2xl p-6 text-red-300 text-center` with error message |
| success | SearchBar + WeatherCard + StatsGrid + ForecastStrip |

---

## Acceptance Criteria (all must pass)

- [ ] `npx tsc --noEmit` — zero errors
- [ ] `npm run build` — zero errors, zero warnings
- [ ] `npm run lint` — clean
- [ ] App renders search bar on load
- [ ] Searching "London" shows temp, condition, stats, 3-day forecast
- [ ] Loading spinner appears during fetch
- [ ] Invalid city shows error state
- [ ] No horizontal overflow at 375px width
- [ ] No external icon libraries, no inline styles, no `.env` needed

## Handoff
When done, tell Mo: "Code complete. Build passing. Ready for QA." and share the project directory path.
