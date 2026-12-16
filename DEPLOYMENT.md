# Deployment & Migration Guide — Techno Services & Techno Cables (MERN)

This repository is structured for independent **frontend** (`client/`) and **backend** (`server/`) deployments, with zero hosting-provider lock-in. You can deploy first on **Render** (Phase 2), verify all features (Phase 3), and later migrate the exact same GitHub repository to **Hostinger** (Phase 4) with your existing domain (Phase 5).

---

## 1. Independent Build & Start Reference

| Service | Root Directory | Build Command | Publish / Start |
| :--- | :--- | :--- | :--- |
| **Backend API** (`Node + Express`) | `server` | `npm install --omit=dev` | `npm start` (`node src/index.js`) |
| **Frontend SPA** (`React + Vite`) | `client` | `npm install && npm run build` | Publish `dist/` (Static) |

> **Unified Node Hosting (optional for Hostinger VPS / single-app Node server):**
> Run `npm run install:all && npm run build && npm start` from the repository root (`/`). Express serves `/api/*` and falls back to `client/dist/index.html` automatically.

---

## 2. Database Setup — MongoDB Atlas (Provider-Independent)

1. Create a free **M0 Cluster** in [MongoDB Atlas](https://cloud.mongodb.com).
2. Under **Database Access**, create a database user (strong password without unencoded special characters like `@` or `:` — URL-encode if needed).
3. Under **Network Access**, add `0.0.0.0/0` (or Render/Hostinger outbound IPs) so cloud servers can connect.
4. Copy the SRV URI (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/techno_services?retryWrites=true&w=majority`).
5. On initial boot, `ensureSeeded()` automatically seeds the `solutions`, `clients`, `cableproducts`, and initial `admin` user into MongoDB Atlas without overwriting existing records.

---

## 3. Temporary Deployment on Render (Phase 2)

### A. Backend Web Service (`server`)
- **Service Type**: Web Service
- **Repository**: `https://github.com/bairedlapavankumar/Techno-Services` (`main` branch)
- **Root Directory**: `server`
- **Runtime**: `Node`
- **Build Command**: `npm install --omit=dev`
- **Start Command**: `npm start`
- **Health Check Path**: `/api/health`
- **Environment Variables**:
  - `NODE_ENV` = `production`
  - `MONGODB_URI` = `mongodb+srv://...` *(your Atlas URI)*
  - `ALLOW_IN_MEMORY_DB` = `false`
  - `JWT_SECRET` = *(generate a strong 32+ char random secret)*
  - `JWT_EXPIRES_IN` = `12h`
  - `CLIENT_URL` = `https://<your-render-frontend>.onrender.com` *(update after Static Site creation; comma-separated for multiple domains)*
  - `ADMIN_NAME` = `Techno Administrator`
  - `ADMIN_EMAIL` = `admin@technoindia.com`
  - `ADMIN_PASSWORD` = *(set a strong production password)*
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` *(optional, for live inquiry emails)*

> Note: Render injects `PORT` automatically and Express binds on `0.0.0.0:$PORT`.

### B. Frontend Static Site (`client`)
- **Service Type**: Static Site
- **Repository**: `https://github.com/bairedlapavankumar/Techno-Services` (`main` branch)
- **Root Directory**: `client`
- **Build Command**: `npm install && npm run build`
- **Publish Directory**: `dist`
- **Environment Variables**:
  - `VITE_API_URL` = `https://<your-render-backend>.onrender.com` *(no trailing slash)*
- **Redirects / Rewrites** (critical for React Router SPA routes such as `/solutions`, `/cables`, `/login`):
  - Source: `/*`
  - Destination: `/index.html`
  - Action: `Rewrite`

After creating the Static Site, copy its `https://...onrender.com` URL back into the Backend Web Service's `CLIENT_URL` variable so CORS allows live API calls.

---

## 4. Migration to Hostinger & Existing Domain (Phases 4–5)

- Deploy the exact same `main` branch and `MONGODB_URI` to Hostinger (Hostinger Node.js App / VPS or separate Frontend Hosting + Node API).
- **Email Safety Checklist Before DNS Changes**:
  - Record and keep all existing **MX**, **TXT (SPF)**, **DKIM (`_domainkey`)**, and **DMARC (`_dmarc`)** DNS records at your current registrar before pointing `A` (`@`) and `CNAME` (`www`) to Hostinger.
  - Only update web `A`/`CNAME` records (avoid blind nameserver swaps unless all mail DNS records are replicated verbatim first).
  - Enable Let's Encrypt / AutoSSL once DNS propagates, and update `CLIENT_URL` to include `https://yourdomain.com,https://www.yourdomain.com`.

---

## 5. Deploying Complete Frontend + Backend on Vercel

This repository supports **both** a unified Single-Project Vercel deployment (recommended—same origin, zero CORS issues) and Two Separate Vercel Projects.

### Option A: Single Vercel Project (Recommended)
- **Root Directory**: *(leave empty / `.`)*
- **Framework Preset**: `Other` (uses root `vercel.json`)
- **Environment Variables** (in Vercel Project → Settings → Environment Variables):
  - `MONGODB_URI` = `mongodb+srv://...` *(your Atlas URI)*
  - `ALLOW_IN_MEMORY_DB` = `false`
  - `JWT_SECRET` = *(strong random 32+ char secret)*
  - `JWT_EXPIRES_IN` = `12h`
  - `ADMIN_NAME` / `ADMIN_EMAIL` / `ADMIN_PASSWORD` *(optional if Atlas admin already seeded)*
  - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` *(optional)*
  - Do **not** set `NODE_ENV=production` manually on Vercel (Vercel sets it automatically at runtime; setting it at build time makes npm skip `vite` unless `--include=dev` is used), and do **not** set `VITE_API_URL`.

### Option B: Two Separate Vercel Projects (`server` + `client`)
1. **Backend Project**: `Root Directory = server`, Framework = `Other` (uses `server/vercel.json` + `server/api/index.js`). Set `NODE_ENV`, `MONGODB_URI`, `ALLOW_IN_MEMORY_DB=false`, `JWT_SECRET`, `CLIENT_URL=https://<your-frontend>.vercel.app`.
2. **Frontend Project**: `Root Directory = client`, Framework = `Vite` (uses `client/vercel.json`). Set `VITE_API_URL=https://<your-backend>.vercel.app`.
