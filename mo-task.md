# Task: Weather Dashboard — Mo (QA)

## Your Role
You are the **QA agent**. Jeez has built everything. Your job is to verify correctness, catch bugs, and confirm the acceptance criteria. You do NOT write new features.

---

## Prerequisites
Jeez has completed the build and handed off. Confirm the project directory exists and `npm install` has been run.

---

## Step 1: TypeScript Check

```bash
cd weather-dashboard
npx tsc --noEmit
```

- [ ] Zero errors. If errors exist, report them to Jeez with file + line details.

---

## Step 2: Lint Check

```bash
npm run lint
```

- [ ] Zero lint errors or warnings. Report any issues.

---

## Step 3: Build Check

```bash
npm run build
```

- [ ] Build succeeds. Report any errors or warnings.

---

## Step 4: Runtime Smoke Test

```bash
npm run dev
```

Open `http://localhost:3000` and manually verify:

| Check | Expected |
|-------|----------|
| Initial load | Search bar visible, prompt text shown |
| Search "London" | Loads temp, condition, WeatherIcon emoji, city/country |
| Stats grid | Shows Feels Like, Humidity, Wind, Visibility with values |
| Forecast strip | Shows 3 days with date, emoji, high/low temps |
| Loading state | Spinner visible during fetch |
| Bad city ("aaaaaa") | Error card shown, not a crash |
| Narrow viewport (375px) | No horizontal scroll on main content |

---

## Step 5: Code Review

Read through each file and flag:
- Any `any` types used without justification
- Missing `'use client'` on components using hooks/state
- Hardcoded values that should be dynamic
- Dead code, unused imports
- Accessibility issues (missing `alt`, `role`, `aria-label`)

Files to review:
- `lib/wttr.ts`
- `hooks/useWeather.ts`
- `app/layout.tsx`
- `app/page.tsx`
- `components/SearchBar.tsx`
- `components/WeatherCard.tsx`
- `components/WeatherIcon.tsx`
- `components/StatsGrid.tsx`
- `components/ForecastStrip.tsx`

---

## Acceptance Criteria (all must pass)

- [ ] `npx tsc --noEmit` — zero errors
- [ ] `npm run build` — zero errors
- [ ] `npm run lint` — clean
- [ ] App renders correctly on initial load
- [ ] Search for a valid city shows full dashboard
- [ ] Search for an invalid city shows error (no crash)
- [ ] Loading spinner appears during fetch
- [ ] No horizontal overflow at 375px
- [ ] WeatherIcon shows emoji (not broken/blank)
- [ ] No inline styles, no external icon libraries

---

## Handoff
When QA passes, tell Mary: "QA complete. All checks pass. Ready for DevOps." Include:
- Any non-blocking notes Jeez should know about (optional)
- The absolute path to the `weather-dashboard/` directory
