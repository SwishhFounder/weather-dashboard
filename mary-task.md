# Task: Weather Dashboard — Mary (DevOps)

## Your Role
You are the **DevOps agent**. QA has passed. Your job is to prepare the repo for distribution: docs, license, git hygiene, and push to GitHub.

---

## Prerequisites
- Mo (QA) has signed off — all checks pass
- You have the absolute path to the `weather-dashboard/` directory
- You have GitHub CLI (`gh`) available or can use `git` + a remote URL

---

## Step 1: `.gitignore`

Create `weather-dashboard/.gitignore`:

```
# Dependencies
node_modules/

# Next.js build output
.next/
out/

# Environment files
.env
.env.local
.env.*.local

# Debug logs
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# OS files
.DS_Store
Thumbs.db

# Editor
.vscode/
.idea/
*.swp
```

---

## Step 2: `LICENSE`

Create `weather-dashboard/LICENSE` (MIT):

```
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## Step 3: `README.md`

Create `weather-dashboard/README.md`:

```markdown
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

## API

Weather data is fetched client-side from:
```
https://wttr.in/{city}?format=j1
```

No API key or environment variables needed.

## License

MIT
```

---

## Step 4: Git Init + Initial Commit

```bash
cd weather-dashboard
git init
git add .
git commit -m "feat: initial weather dashboard

- Next.js 15 App Router + Tailwind CSS
- wttr.in API integration (no API key required)
- Current conditions, stats grid, 3-day forecast
- Glassmorphism dark UI, responsive layout"
```

---

## Step 5: Push to GitHub

Using GitHub CLI:

```bash
gh repo create weather-dashboard \
  --public \
  --source=. \
  --remote=origin \
  --push \
  --description "A clean weather dashboard built with Next.js 15, Tailwind CSS, and wttr.in"
```

If `gh` is not available, output the manual steps:
1. Create a repo at https://github.com/new named `weather-dashboard`
2. Run:
```bash
git remote add origin https://github.com/<username>/weather-dashboard.git
git branch -M main
git push -u origin main
```

---

## Done When

- [ ] `.gitignore` created and correct
- [ ] `LICENSE` created (MIT)
- [ ] `README.md` created with accurate content
- [ ] `git log` shows initial commit
- [ ] Repo is live on GitHub (or manual instructions provided if `gh` unavailable)

## Final Output
Reply with: "DevOps complete. Repo live at: [GitHub URL]" (or the manual push instructions if needed).
