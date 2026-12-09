import express from "express";
import rateLimit from "express-rate-limit";
import User from "../models/User.js";
import { protect, signAuthToken } from "../middleware/auth.js";
import { validateLoginPayload } from "../middleware/validate.js";

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts. Please try again in 15 minutes." }
});

router.post("/login", loginLimiter, async (req, res, next) => {
  try {
    const { error, data } = validateLoginPayload(req.body);
    if (error) {
      return res.status(400).json({ error });
    }

    const user = await User.findOne({ email: data.email }).select("+passwordHash");
    if (!user || !(await user.comparePassword(data.password))) {
      return res.status(401).json({ error: "Invalid email or password." });
    }

    user.lastLoginAt = new Date();
    await user.save();

    const { token, expiresIn } = signAuthToken(user);

    res.json({
      token,
      expiresIn,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        lastLoginAt: user.lastLoginAt
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get("/me", protect, (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      lastLoginAt: req.user.lastLoginAt
    }
  });
});

export default router;
