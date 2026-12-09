import express from "express";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import Solution from "../models/Solution.js";
import Client from "../models/Client.js";
import CableProduct from "../models/CableProduct.js";
import Inquiry from "../models/Inquiry.js";
import { TECHNO_CABLES_META } from "../seed/seedData.js";
import { getConnectionMode, isDatabaseReady } from "../config/db.js";
import { resolveInquiryRouting, sendInquiryEmail } from "../utils/mailer.js";
import { protect, requireAdmin } from "../middleware/auth.js";
import { validateInquiryPayload } from "../middleware/validate.js";

const router = express.Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many inquiry submissions from this IP. Please try again shortly." }
});

const searchLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Search rate limit exceeded. Please slow down." }
});

router.get("/health", async (_req, res, next) => {
  try {
    const dbReady = isDatabaseReady();
    if (!dbReady) {
      return res.status(503).json({ status: "degraded", database: "disconnected" });
    }
    const [solutions, clients, cables] = await Promise.all([
      Solution.countDocuments(),
      Client.countDocuments(),
      CableProduct.countDocuments()
    ]);
    res.json({
      status: "ok",
      database: getConnectionMode(),
      uptimeSeconds: Math.round(process.uptime()),
      counts: { solutions, clients, cables }
    });
  } catch (err) {
    next(err);
  }
});

router.get("/solutions", async (_req, res, next) => {
  try {
    const items = await Solution.find().sort({ order: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/clients", async (req, res, next) => {
  try {
    const { sector } = req.query;
    const allowedSectors = new Set(["defence", "energy", "industrial"]);
    const filter = sector && sector !== "all" && allowedSectors.has(String(sector))
      ? { sector: String(sector) }
      : {};
    const items = await Client.find(filter).sort({ code: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/cables", async (req, res, next) => {
  try {
    const { category } = req.query;
    const allowedCategories = new Set([
      "coaxial",
      "control",
      "instrumentation",
      "cctv-data",
      "coaxial-cctv",
      "assemblies",
      "ex-stock"
    ]);
    const filter = category && category !== "all" && allowedCategories.has(String(category))
      ? { category: String(category) }
      : {};
    const items = await CableProduct.find(filter).sort({ order: 1 }).lean();
    res.json({
      products: items,
      meta: TECHNO_CABLES_META
    });
  } catch (err) {
    next(err);
  }
});

router.get("/cables/technical-data", (_req, res) => {
  res.json(TECHNO_CABLES_META.technicalData);
});

router.get("/search", searchLimiter, async (req, res, next) => {
  try {
    const q = String(req.query.q || "").trim().slice(0, 80);
    if (!q) {
      const [topSolutions, topCables] = await Promise.all([
        Solution.find().sort({ order: 1 }).limit(4).lean(),
        CableProduct.find().sort({ order: 1 }).limit(2).lean()
      ]);
      return res.json([
        ...topSolutions.map((s) => ({ title: s.title, category: "Security Solution", route: s.detailRoute })),
        ...topCables.map((c) => ({ title: c.title, category: "Techno Cables", route: `/cables#${c.slug}` }))
      ]);
    }

    const regex = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    const [solutions, clients, cables] = await Promise.all([
      Solution.find({ $or: [{ title: regex }, { summary: regex }, { highlights: regex }] }).lean(),
      Client.find({ $or: [{ name: regex }, { department: regex }, { city: regex }, { sectorLabel: regex }] }).lean(),
      CableProduct.find({ $or: [{ title: regex }, { description: regex }, { keySpecs: regex }] }).lean()
    ]);

    const techTopics = [
      { title: "Copper Conductors AWG & IEC 334 Table (H2)", category: "Technical Data", route: "/cables#technical-data", keywords: "awg copper conductor diameter resistance iec 334 cross section" },
      { title: "VDE 0295 / 0100 Resistance, Power Rating & Derating (H3)", category: "Technical Data", route: "/cables#technical-data", keywords: "vde power rating fuse load derating ambient resistance formulae impedance reactance" },
      { title: "Special Cable Construction & Polymer Guide (H4–H6)", category: "Technical Data", route: "/cables#technical-data", keywords: "braid armour pur neoprene pvc polyethylene silicon rubber fep ptfe silver nickel" },
      { title: "Insulation Material Properties — Electrical & Mechanical (H1, H7–H8)", category: "Technical Data", route: "/cables#technical-data", keywords: "insulation dielectric breakdown voltage radiation density tensile flammability xlpe ldpe hdpe etfe" }
    ].filter((t) => regex.test(t.title) || regex.test(t.keywords));

    res.json([
      ...solutions.map((s) => ({ title: s.title, category: "Security Solution", route: s.detailRoute })),
      ...cables.map((c) => ({ title: c.title, category: "Techno Cables", route: `/cables#${c.slug}` })),
      ...techTopics.map(({ title, category, route }) => ({ title, category, route })),
      ...clients.map((cl) => ({ title: `${cl.name} (${cl.city})`, category: cl.sectorLabel, route: `/clients?sector=${cl.sector}` }))
    ]);
  } catch (err) {
    next(err);
  }
});

// Public endpoint: submit a Project or Cable Inquiry
router.post("/inquiries", inquiryLimiter, async (req, res, next) => {
  try {
    const { error, data } = validateInquiryPayload(req.body);
    if (error) {
      return res.status(400).json({ error });
    }

    const routing = resolveInquiryRouting(data.solution);
    const created = await Inquiry.create({
      ...data,
      department: routing.department,
      routedTo: routing.recipients
    });

    const mailResult = await sendInquiryEmail(created);
    created.emailStatus = mailResult.emailStatus;
    created.emailMessageId = mailResult.emailMessageId;
    created.emailError = mailResult.emailError;
    await created.save();

    res.status(201).json({
      message:
        mailResult.emailStatus === "sent"
          ? `Inquiry saved and email sent to ${routing.department}`
          : `Inquiry saved and routed to ${routing.department}`,
      inquiryId: created._id,
      createdAt: created.createdAt,
      department: routing.department,
      routedTo: routing.recipients,
      emailStatus: mailResult.emailStatus,
      mailtoUrl: mailResult.mailtoUrl
    });
  } catch (err) {
    next(err);
  }
});

// Protected Admin endpoints for managing inquiries
router.get("/inquiries", protect, requireAdmin, async (req, res, next) => {
  try {
    const { department, status, q } = req.query;
    const filter = {};
    if (department && ["Techno Services", "Techno Cables"].includes(String(department))) {
      filter.department = String(department);
    }
    if (status && ["new", "in_progress", "resolved"].includes(String(status))) {
      filter.status = String(status);
    }
    if (q && String(q).trim()) {
      const regex = new RegExp(String(q).trim().slice(0, 80).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: regex }, { organization: regex }, { email: regex }, { solution: regex }];
    }

    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 }).limit(100).lean();
    res.json(inquiries);
  } catch (err) {
    next(err);
  }
});

router.patch("/inquiries/:id", protect, requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid inquiry ID." });
    }

    const updates = {};
    if (req.body.status !== undefined) {
      if (!["new", "in_progress", "resolved"].includes(req.body.status)) {
        return res.status(400).json({ error: "Invalid status value." });
      }
      updates.status = req.body.status;
    }
    if (req.body.adminNotes !== undefined) {
      updates.adminNotes = String(req.body.adminNotes).trim().slice(0, 1000);
    }

    const updated = await Inquiry.findByIdAndUpdate(id, { $set: updates }, { new: true }).lean();
    if (!updated) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

router.delete("/inquiries/:id", protect, requireAdmin, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ error: "Invalid inquiry ID." });
    }
    const deleted = await Inquiry.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ error: "Inquiry not found." });
    }
    res.json({ deletedId: deleted._id });
  } catch (err) {
    next(err);
  }
});

export default router;
