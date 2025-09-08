# Project Angel – Vite + React + Tailwind (Frontend) & Express API (Backend)

**SEO-focused, fast, and production-ready.** Frontend deploys on Vercel; backend on Render.

## Structure
```
angel-project/
  frontend/  # Vite + React + Tailwind + react-helmet-async
  backend/   # Express API (newsletter, contact, partnerships) + MongoDB
  .env.template
  README.md
```

## Quick Start

### 1) Frontend
```
cd frontend
npm install
npm run dev   # http://localhost:5173
npm run build # output in dist/
```
Set `VITE_API_BASE_URL` in a `.env` file (copy from root `.env.template`).

### 2) Backend
```
cd backend
npm install
npm run dev   # nodemon (http://localhost:8080)
# or
npm start
```
Set `MONGODB_URI`, `CORS_ORIGIN`, `PORT` in a `.env` file (copy from root `.env.template`).

## Deployment
- **Frontend (Vercel)**: Use `npm run build` with output `dist`. No Next.js needed.
- **Backend (Render)**: Use `npm start`; set environment variables. Health check `/health`.

## SEO
- `react-helmet-async` per page for titles + meta.
- `public/sitemap.xml` and `public/robots.txt` included.
- External links use `rel="noopener noreferrer"`.

## API Endpoints
- `POST /api/newsletter` → { email }
- `POST /api/contact` → { name, email, message }
- `POST /api/partnerships` → { name, email, company, website, message }

Data is saved to MongoDB (see `backend/models/Submission.js`).

---

© 2025 Angel Kellogg