# 🌤️ Weather Dashboard

A clean, single-page weather dashboard built with **Next.js 15**, **Tailwind CSS**, and the free [wttr.in](https://wttr.in) API. No API key required.

## Features

- 🔍 Search any city worldwide
- 🌡️ Current temperature and feels-like
- 💧 Humidity, wind speed/direction, visibility
- 📅 3-day forecast
- 🎨 Glassmorphism dark UI
- 📱 Responsive (mobile-friendly)

## Tech Stack

- [Next.js 15](https://nextjs.org/) (App Router)
- [Tailwind CSS](https://tailwindcss.com/)
- [wttr.in JSON API](https://wttr.in/:help)
- TypeScript

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
npm start
```

## Project Structure

```
weather-dashboard/
├── app/
│   ├── layout.tsx          # Root layout, font, background
│   └── page.tsx            # Main page — state + component orchestration
├── components/
│   ├── SearchBar.tsx       # City input + submit button
│   ├── WeatherCard.tsx     # Hero current-weather card
│   ├── StatsGrid.tsx       # Feels-like, humidity, wind, visibility
│   ├── ForecastStrip.tsx   # 3-day forecast row
│   └── WeatherIcon.tsx     # Emoji mapper by weather code
├── hooks/
│   └── useWeather.ts       # Fetch + loading/error state
├── lib/
│   └── wttr.ts             # Types + fetch helper
└── tailwind.config.ts
```

## API

Weather data is fetched client-side from:

```
https://wttr.in/{city}?format=j1
```

No API key or environment variables needed.

## License

MIT © 2026 Krishna Ganesh
