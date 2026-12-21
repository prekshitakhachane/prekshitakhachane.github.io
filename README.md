# Prekshita — JSON-Driven React Portfolio

A modern, mobile-first, responsive personal portfolio built with **React.js**, **Vite**, **Bootstrap 5**, and a central **JSON content database** (`public/data/portfolio.json`), ready for automated deployment to **GitHub Pages** and installable as a **Progressive Web App (PWA)**.

---

## Key Features

- **100% JSON-Driven Content**: Update personal details, bio, skills, experience, projects, education, certifications, achievements, services, social links, theme colors, and section visibility by editing `public/data/portfolio.json`—no React code changes required.
- **Native Mobile-App Experience**: Mobile-first layout, sticky header, 70%-width slide-over drawer with keyboard focus trap, fixed mobile bottom navigation bar, safe-area inset support, and floating quick-contact buttons.
- **Preserved Visual Identity**: Dark (`#050816`) & Light (`#f5f7fd`) theme toggle persisted in `localStorage`, animated neural-network canvas, typewriter role cycling, 5-stage AI/RAG pipeline showcase, animated stat counters, and Bootstrap-styled project detail modal.
- **Real Client-Side Actions**: Actual PDF resume download/open, vCard (`.vcf`) contact export, clipboard email copy, and honest `mailto:` contact form (no fake backend).
- **PWA Support**: Includes `public/manifest.webmanifest` and `public/sw.js` with network-first caching for JSON data and subpath-safe registration.
- **GitHub Pages Ready**: Dynamic `VITE_BASE_PATH` support in `vite.config.js` and automated deployment via `.github/workflows/deploy.yml`.

---

## Technology Stack

- **Frontend**: React 18, JavaScript (ES6+)
- **Build Tool**: Vite 5
- **Styling & Icons**: CSS3 (custom design tokens), Bootstrap 5.3, Bootstrap Icons 1.11, Devicon
- **Data**: `public/data/portfolio.json` with runtime validation (`src/utils/validatePortfolio.js`)
- **Hosting & CI/CD**: GitHub Pages + GitHub Actions

---

## Project Structure

```text
├── .github/workflows/
│   └── deploy.yml              # Automated GitHub Pages build & deploy
├── public/
│   ├── assets/
│   │   ├── documents/          # Place your resume PDF here
│   │   └── images/             # Place profile & project images here
│   ├── data/
│   │   └── portfolio.json      # Central JSON content database
│   ├── icons/
│   │   └── icon.svg            # App icon for favicon & PWA
│   ├── manifest.webmanifest    # PWA manifest
│   └── sw.js                   # Service worker for offline fallback
├── src/
│   ├── components/             # Modular React UI components
│   ├── hooks/                  # Custom hooks (data, theme, scrollSpy, toast)
│   ├── styles/
│   │   └── portfolio.css       # Design tokens, dark/light themes & responsive CSS
│   ├── utils/                  # JSON validator, URL helpers, vCard generator
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── JSON-GUIDE.md               # Beginner's guide to editing portfolio.json
├── PROJECT_ANALYSIS.md         # Analysis of the original HTML portfolio
└── TESTING_REPORT.md           # Build and verification report
```

---

## Local Development

### Prerequisites
- Node.js 18+ (tested with Node v22.20.0)
- npm 9+

### Setup & Run
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (typically `http://localhost:5173/`).

### Production Build & Preview
```bash
npm run build
npm run preview
```

---

## Deploying to GitHub Pages

1. Push this repository to GitHub (branch `main` or `master`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` or `master` will automatically run `.github/workflows/deploy.yml`, set `VITE_BASE_PATH=/<repository-name>/`, build `dist/`, and publish to `https://<username>.github.io/<repository-name>/`.

---

## SEO Note for Client-Side JSON Rendering

Search engine crawlers that do not execute JavaScript will read the static `<title>`, `<meta name="description">`, and Open Graph tags in `index.html`, while `src/App.jsx` updates `document.title` and meta tags dynamically after `portfolio.json` loads. If you change the portfolio owner's name or primary title, also update the static meta tags in `index.html` for optimal social sharing and SEO.
