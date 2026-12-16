import mongoose from "mongoose";

let memoryServer = null;
let connectionMode = "disconnected";

/**
 * Connect to MongoDB Atlas / local MongoDB.
 * Only falls back to embedded MongoMemoryServer in non-production environments
 * when ALLOW_IN_MEMORY_DB is not explicitly "false".
 */
export async function connectDatabase() {
  if (mongoose.connection.readyState === 1) {
    return connectionMode;
  }

  const isProd = process.env.NODE_ENV === "production";
  const allowInMemory = !isProd && String(process.env.ALLOW_IN_MEMORY_DB || "true").toLowerCase() !== "false";
  const envUri = process.env.MONGODB_URI?.trim();

  if (isProd && !envUri) {
    throw new Error("MONGODB_URI is required when NODE_ENV=production.");
  }

  const targetUri = envUri || "mongodb://127.0.0.1:27017/techno_services";
  const safeLabel = targetUri.startsWith("mongodb+srv://") ? "atlas (mongodb+srv)" : "mongodb (external/local)";

  try {
    await mongoose.connect(targetUri, {
      maxPoolSize: 5,
      serverSelectionTimeoutMS: isProd ? 10000 : 3000
    });
    connectionMode = safeLabel;
    console.log(`[MongoDB] Connected via ${connectionMode}`);
    return connectionMode;
  } catch (err) {
    if (!allowInMemory) {
      console.error(`[MongoDB] Connection failed (${err.message}) and in-memory fallback is disabled.`);
      throw err;
    }

    console.warn(`[MongoDB] External URI unavailable (${err.message}). Starting embedded MongoDB for local development...`);
    const { MongoMemoryServer } = await import("mongodb-memory-server");
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: "techno_services" }
    });
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    connectionMode = "embedded (mongodb-memory-server)";
    console.log(`[MongoDB] Connected via ${connectionMode}`);
    return connectionMode;
  }
}

export function getConnectionMode() {
  return connectionMode;
}

export function isDatabaseReady() {
  return mongoose.connection.readyState === 1;
}

export async function closeDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}
