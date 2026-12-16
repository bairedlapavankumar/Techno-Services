import { closeDatabase } from "./config/db.js";
import app, { ensureAppReady } from "./app.js";

const PORT = Number(process.env.PORT) || 5000;
let httpServer = null;

async function start() {
  await ensureAppReady();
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
