import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { connectDatabase, closeDatabase } from "./config/db.js";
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
const PORT = Number(process.env.PORT) || 5000;

// Render / Hostinger reverse proxy support for accurate client IP & rate limiting
app.set("trust proxy", 1);

// Security HTTP headers (allowing same/cross-origin images & assets cleanly)
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" }
  })
);

// Environment-driven CORS whitelist (comma-separated CLIENT_URL)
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

const allowedOrigins = new Set([
  ...configuredOrigins,
  ...(process.env.NODE_ENV === "production" ? [] : DEFAULT_DEV_ORIGINS)
]);

app.use(
  cors({
    origin(origin, callback) {
      // Allow requests without Origin header (curl, server health checks, same-origin navigation)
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

// Serve shared /images directory if present (local or monolithic hosting)
if (fs.existsSync(IMAGES_DIR)) {
  app.use("/images", express.static(IMAGES_DIR, { maxAge: "7d" }));
}

// REST API routes
app.use("/api/auth", authRouter);
app.use("/api", apiRouter);

// API 404 handler
app.use("/api", (_req, res) => {
  res.status(404).json({ error: "API endpoint not found." });
});

// Serve built React SPA when present (Hostinger unified deployment or local production)
if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST, { maxAge: "1d" }));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/images")) {
      return next();
    }
    res.sendFile(path.join(CLIENT_DIST, "index.html"));
  });
}

// Global error handler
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

let httpServer = null;

async function start() {
  await connectDatabase();
  await ensureSeeded();
  httpServer = app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Techno Services MERN server listening on http://0.0.0.0:${PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`[Server] ${signal} received, closing HTTP server and DB...`);
  if (httpServer) {
    await new Promise((resolve) => httpServer.close(resolve));
  }
  await closeDatabase();
  process.exit(0);
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

start().catch((err) => {
  console.error("[Startup Fatal]", err);
  process.exit(1);
});
