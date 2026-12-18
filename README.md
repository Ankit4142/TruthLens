# TruthLens — AI Media Detector

Detect AI-generated images & videos using the **Sightengine GenAI API**.

---

## Project Structure

```
truthlens/
├── index.html
├── vite.config.js
├── package.json          ← Frontend (React + Vite)
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   ├── utils/helpers.js
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── ScoreCircle.jsx
│   │   ├── MetricBar.jsx
│   │   └── ResultCard.jsx
│   └── pages/
│       ├── HomePage.jsx
│       ├── CheckPage.jsx
│       ├── AboutPage.jsx
│       └── ContactPage.jsx
└── server/
    ├── package.json      ← Backend (Express proxy)
    └── index.js          ← Calls Sightengine API
```

---

## Setup & Run

You need **two terminals** — one for backend, one for frontend.

### Terminal 1 — Start Backend (Express Proxy)

```bash
cd server
npm install
npm run dev
```

Server starts at: `http://localhost:3001`

### Terminal 2 — Start Frontend (Vite React)

```bash
# Back in root folder
npm install
npm run dev
```

App opens at: `http://localhost:5173`

---

## How It Works

```
Browser → POST /api/analyse (multipart file)
       → Express server (localhost:3001)
       → Sightengine API (genai + type models)
       → JSON result back to browser
```

The Express server acts as a **CORS proxy** because Sightengine does not allow
direct browser-to-API calls.

---

## Sightengine Models Used

| Model  | What it detects                          |
|--------|------------------------------------------|
| `genai`| AI-generated probability (0.0 – 1.0)    |
| `type` | photo / illustration / deepfake / ai     |

Score is calculated as: `round(ai_generated * 10)` clamped to 1–10.

---

## Production Deployment

- Deploy the `server/` folder to any Node.js host (Railway, Render, Fly.io)
- Update `BACKEND_URL` in `src/pages/CheckPage.jsx` to your deployed server URL
- Build frontend: `npm run build` → deploy `dist/` to Vercel / Netlify
