import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";

let memoryServer = null;
let connectionMode = "disconnected";

/**
 * Connect to external MongoDB if reachable; otherwise start an embedded
 * MongoDB instance so the MERN stack runs out-of-the-box without manual setup.
 */
export async function connectDatabase() {
  const targetUri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/techno_services";

  try {
    await mongoose.connect(targetUri, { serverSelectionTimeoutMS: 2500 });
    connectionMode = `external (${targetUri})`;
    console.log(`[MongoDB] Connected to ${connectionMode}`);
    return connectionMode;
  } catch (err) {
    console.log(`[MongoDB] External URI unavailable (${err.message}). Starting embedded MongoDB...`);
    memoryServer = await MongoMemoryServer.create({
      instance: { dbName: "techno_services" }
    });
    const memUri = memoryServer.getUri();
    await mongoose.connect(memUri);
    connectionMode = "embedded (mongodb-memory-server)";
    console.log(`[MongoDB] Connected to ${connectionMode}`);
    return connectionMode;
  }
}

export function getConnectionMode() {
  return connectionMode;
}

export async function closeDatabase() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
  }
}
