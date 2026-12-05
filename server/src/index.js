import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDatabase } from "./config/db.js";
import { ensureSeeded } from "./seed/seedData.js";
import apiRouter from "./routes/api.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PROJECT_ROOT = path.resolve(__dirname, "../..");
const IMAGES_DIR = path.join(PROJECT_ROOT, "images");
const CLIENT_DIST = path.join(PROJECT_ROOT, "client", "dist");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve shared /images directory for user-supplied photos & logos
if (fs.existsSync(IMAGES_DIR)) {
  app.use("/images", express.static(IMAGES_DIR));
}

// REST API routes
app.use("/api", apiRouter);

// Serve built React SPA in production
if (fs.existsSync(CLIENT_DIST)) {
  app.use(express.static(CLIENT_DIST));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api") || req.path.startsWith("/images")) {
      return next();
    }
    res.sendFile(path.join(CLIENT_DIST, "index.html"));
  });
}

// Global error handler
app.use((err, _req, res, _next) => {
  console.error("[API Error]", err);
  res.status(500).json({ error: err.message || "Internal server error" });
});

async function start() {
  await connectDatabase();
  await ensureSeeded();
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`[Server] Techno Services MERN server running at http://127.0.0.1:${PORT}`);
  });
}

start().catch((err) => {
  console.error("[Startup Fatal]", err);
  process.exit(1);
});
