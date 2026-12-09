import jwt from "jsonwebtoken";
import User from "../models/User.js";

const DEV_FALLBACK_SECRET = "dev-only-techno-services-secret-change-in-prod";

function getJwtSecret() {
  const configured = process.env.JWT_SECRET?.trim();
  if (configured) return configured;

  if (process.env.NODE_ENV === "production") {
    throw new Error("JWT_SECRET environment variable must be configured in production.");
  }
  return DEV_FALLBACK_SECRET;
}

export function signAuthToken(user) {
  const expiresIn = process.env.JWT_EXPIRES_IN?.trim() || "12h";
  const token = jwt.sign(
    { sub: String(user._id), role: user.role, email: user.email },
    getJwtSecret(),
    { expiresIn }
  );
  return { token, expiresIn };
}

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";

    if (!token) {
      return res.status(401).json({ error: "Authentication required. Please sign in." });
    }

    const payload = jwt.verify(token, getJwtSecret());
    const user = await User.findById(payload.sub).lean();
    if (!user) {
      return res.status(401).json({ error: "Session user no longer exists." });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid or expired session token." });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== "admin") {
    return res.status(403).json({ error: "Administrator privileges required." });
  }
  next();
}
