# 🌐 Page Pulse

**Website SEO & Page Auditor** — enter any URL and get an instant, structured report on its SEO and page-health fundamentals.

Built as a production-quality internship submission for **Digital Heroes**.

<p>
  <img alt="React" src="https://img.shields.io/badge/Frontend-React%20%2B%20Vite-4F46E5" />
  <img alt="Node" src="https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-7C3AED" />
  <img alt="Tailwind" src="https://img.shields.io/badge/Styling-TailwindCSS-06B6D4" />
  <img alt="License" src="https://img.shields.io/badge/License-MIT-6B7280" />
</p>

---

## ✨ Features

- **One-click page audit** — paste a URL, click *Analyze Website*, get a full report in seconds.
- **Real metrics, not guesses** — HTTP status, response time, page title, meta description, H1 count, images missing `alt` text, and approximate word count, all parsed live from the target page's HTML.
- **Never crashes** — every failure mode (invalid URL, timeout, DNS failure, non-HTML response, server errors, rate limits) is caught and returned as a clear, human-readable message instead of a stack trace or a hang.
- **SSRF-safe by design** — the backend refuses to audit `localhost` or any private/internal IP range, so the service can't be turned into a proxy into your own network.
- **Premium SaaS-grade UI** — gradient buttons, soft shadows, rounded cards, staggered result animations, skeleton loaders, and a signature EKG-style "pulse" waveform that doubles as the loading indicator.
- **Copy JSON** — grab the raw report as JSON with one click, for dropping into a ticket or a spreadsheet.
- **Fully responsive** — comfortable on mobile, tablet, and desktop.

## 🛠 Tech Stack

| Layer      | Technology                                              |
|------------|----------------------------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS, Axios                       |
| Backend    | Node.js, Express.js                                       |
| Scraping   | Axios (HTTP), Cheerio (HTML parsing)                      |
| Security   | Helmet, CORS, express-rate-limit, SSRF-guarded URL resolution |
| Deployment | Vercel (frontend), Render (backend)                        |

## 📁 Project Structure

```
page-pulse/
├── backend/
│   ├── src/
│   │   ├── config/         # env loading, centralized config
│   │   ├── controllers/    # request → response orchestration
│   │   ├── middlewares/    # validation, rate limiting, error handling
│   │   ├── routes/         # Express route definitions
│   │   ├── services/       # scraping (axios) + analysis (cheerio) — pure logic
│   │   ├── utils/          # AppError, asyncHandler, URL validation
│   │   └── app.js          # Express app assembly
│   ├── server.js           # process bootstrap
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/     # Header, Hero, UrlForm, ResultCard, PulseWave, etc.
    │   ├── pages/           # Home.jsx — composes the full audit flow
    │   ├── services/       # auditService.js — API client
    │   ├── hooks/           # useAudit.js — request state machine
    │   ├── utils/           # client-side validation & formatting helpers
    │   └── App.jsx
    ├── .env.example
    └── package.json
```

## 🚀 Installation

### Prerequisites
- Node.js ≥ 18
- npm

### 1. Clone and install

```bash
git clone <your-repo-url> page-pulse
cd page-pulse
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env   # adjust values if needed
npm run dev             # starts on http://localhost:5000
```

### 3. Frontend setup

```bash
cd frontend
npm install
cp .env.example .env    # points VITE_API_BASE_URL at your backend
npm run dev              # starts on http://localhost:5173
```

Open `http://localhost:5173` — the app is ready to audit.

## 📡 API Reference

### `POST /api/audit`

Analyzes a website and returns a structured report.

**Request body**

```json
{
  "url": "openai.com"
}
```

URLs are accepted with or without a protocol; `openai.com` is normalized to `https://openai.com`.

**Success response — `200 OK`**

```json
{
  "success": true,
  "data": {
    "url": "https://openai.com/",
    "status": 200,
    "responseTime": "320 ms",
    "title": "OpenAI",
    "metaDescription": "OpenAI is an AI research and deployment company.",
    "h1Count": 2,
    "missingAltImages": 3,
    "wordCount": 1823
  }
}
```

**Error response — `4xx` / `5xx`**

```json
{
  "success": false,
  "error": {
    "message": "That domain couldn't be resolved. Double-check the URL.",
    "code": "DNS_LOOKUP_FAILED"
  }
}
```

| Code                     | Status | Meaning                                      |
|--------------------------|--------|-----------------------------------------------|
| `MISSING_URL`            | 400    | No `url` field in the request body            |
| `INVALID_URL`            | 400    | URL doesn't parse                              |
| `UNSUPPORTED_PROTOCOL`   | 400    | Not `http://` or `https://`                    |
| `BLOCKED_HOST`           | 400    | Points at localhost / a private IP range       |
| `DNS_LOOKUP_FAILED`      | 400    | Domain doesn't resolve                         |
| `TIMEOUT`                | 504    | Target site took too long to respond           |
| `CONNECTION_REFUSED`     | 502    | Target server refused the connection           |
| `NOT_HTML`               | 422    | Response wasn't an HTML page                   |
| `PAGE_TOO_LARGE`         | 413    | Response exceeded the size limit               |
| `RATE_LIMITED`           | 429    | Too many audit requests from this client       |
| `TLS_ERROR`              | 502    | SSL certificate couldn't be verified            |
| `FETCH_FAILED`           | 502    | Generic network/unreachable failure             |
| `INTERNAL_ERROR`         | 500    | Unexpected server-side error                    |

### `GET /api/health`

Simple uptime check for deployment platforms.

## ☁️ Deployment

### Backend → Render

1. Push the `backend/` folder to a Git repository.
2. On Render: **New → Web Service**, connect the repo, set root directory to `backend`.
3. Build command: `npm install` · Start command: `npm start`.
4. Add environment variables from `.env.example` (in particular, set `CLIENT_ORIGIN` to your deployed frontend URL and `NODE_ENV=production`).

### Frontend → Vercel

1. Push the `frontend/` folder to a Git repository.
2. On Vercel: **New Project**, import the repo, set root directory to `frontend`.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add environment variable `VITE_API_BASE_URL` pointing to your deployed Render backend, e.g. `https://page-pulse-api.onrender.com/api`.

## 🖼 Screenshots

> _Add screenshots here after deploying — landing page, loading state, and results view._

| Landing | Loading | Results |
|---------|---------|---------|
| `screenshots/landing.png` | `screenshots/loading.png` | `screenshots/results.png` |

## 📄 License

MIT — built for the Digital Heroes internship training task.
