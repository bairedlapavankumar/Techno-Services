import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import { ensureSeeded } from "./seed/seedData.js";
import apiRouter from "./routes/api.js";
import authRouter from "./routes/auth.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "../..");
const IMAGES_DIR = path.join(PROJECT_ROOT, "images");
const CLIENT_DIST = path.join(PROJECT_ROOT, "client", "dist");

const app = express();

let initPromise = null;

/**
 * Connect MongoDB & ensure baseline collections are seeded once per runtime instance.
 * Safe for both persistent Node servers (Hostinger/local) and serverless cold starts (Vercel).
 */
export async function ensureAppReady() {
  if (!initPromise) {
    initPromise = (async () => {
      await connectDatabase();
      await ensureSeeded();
    })().catch((err) => {
      initPromise = null;
      throw err;
    });
  }
  return initPromise;
}

// Reverse proxy support (Vercel, Render, Hostinger Nginx)
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

const DEFAULT_DEV_ORIGINS = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "http://localhost:5000",
  "http://127.0.0.1:5000"
];

const configuredOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((o) => o.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const vercelOrigins = [
  process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "",
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : ""
].filter(Boolean);

const allowedOrigins = new Set([
  ...configuredOrigins,
  ...vercelOrigins,
  ...(process.env.NODE_ENV === "production" ? [] : DEFAULT_DEV_ORIGINS)
]);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      const cleanOrigin = origin.replace(/\/+$/, "");
      if (allowedOrigins.size === 0 || allowedOrigins.has(cleanOrigin)) {
        return callback(null, true);
      }
      return callback(new Error(`CORS origin denied: ${cleanOrigin}`));
    },
    credentials: true
  })
);

app.use(express.json({ limit: "100kb" }));

// Ensure DB readiness before handling API requests (crucial for serverless cold starts)
app.use("/api", async (_req, _res, next) => {
  try {
    await ensureAppReady();
    next();
  } catch (err) {
    next(err);
  }
});

// Serve shared /images directory when present on local/monolithic hosting
if (fs.existsSync(IMAGES_DIR)) {
  app.use("/images", express.static(IMAGES_DIR, { maxAge: "7d" }));
}

app.use("/api/auth", authRouter);
app.use("/api", apiRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});

// Serve built React SPA when present locally / on Hostinger (Vercel serves client/dist natively at edge)
if (!process.env.VERCEL && fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST, { maxAge: "1d" }));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/images")) {
      return next();
    }
    res.sendFile(path.join(CLIENT_DIST, "index.html"));
  });
} else {
  app.get("/", (_req, res) => {
    res.json({
      service: "Techno Services & Techno Cables API",
      status: "running",
      health: "/api/health"
    });
  });
}

app.use((err, _req, res, _next) => {
  if (err.message?.startsWith("CORS origin denied")) {
    return res.status(403).json({ error: err.message });
  }
  console.error("[API Error]", err.message);
  const status = err.status || 500;
  res.status(status).json({
    error: process.env.NODE_ENV === "production" && status === 500 ? "Internal server error" : err.message
  });
});

export default app;
