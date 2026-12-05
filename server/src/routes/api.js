import express from "express";
import Solution from "../models/Solution.js";
import Client from "../models/Client.js";
import CableProduct from "../models/CableProduct.js";
import Inquiry from "../models/Inquiry.js";
import { TECHNO_CABLES_META } from "../seed/seedData.js";
import { getConnectionMode } from "../config/db.js";
import { resolveInquiryRouting, sendInquiryEmail } from "../utils/mailer.js";

const router = express.Router();

router.get("/health", async (_req, res, next) => {
  try {
    const [solutions, clients, cables, inquiries] = await Promise.all([
      Solution.countDocuments(),
      Client.countDocuments(),
      CableProduct.countDocuments(),
      Inquiry.countDocuments()
    ]);
    res.json({
      status: "ok",
      database: getConnectionMode(),
      counts: { solutions, clients, cables, inquiries }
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
    const filter = sector && sector !== "all" ? { sector } : {};
    const items = await Client.find(filter).sort({ code: 1 }).lean();
    res.json(items);
  } catch (err) {
    next(err);
  }
});

router.get("/cables", async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = category && category !== "all" ? { category } : {};
    const items = await CableProduct.find(filter).sort({ order: 1 }).lean();
    res.json({
      products: items,
      meta: TECHNO_CABLES_META
    });
  } catch (err) {
    next(err);
  }
});

router.get("/search", async (req, res, next) => {
  try {
    const q = (req.query.q || "").trim();
    if (!q) {
      const topSolutions = await Solution.find().sort({ order: 1 }).limit(4).lean();
      const topCables = await CableProduct.find().sort({ order: 1 }).limit(2).lean();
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

    res.json([
      ...solutions.map((s) => ({ title: s.title, category: "Security Solution", route: s.detailRoute })),
      ...cables.map((c) => ({ title: c.title, category: "Techno Cables", route: `/cables#${c.slug}` })),
      ...clients.map((cl) => ({ title: `${cl.name} (${cl.city})`, category: cl.sectorLabel, route: `/clients?sector=${cl.sector}` }))
    ]);
  } catch (err) {
    next(err);
  }
});

router.get("/inquiries", async (_req, res, next) => {
  try {
    const recent = await Inquiry.find().sort({ createdAt: -1 }).limit(20).lean();
    res.json(recent);
  } catch (err) {
    next(err);
  }
});

router.post("/inquiries", async (req, res, next) => {
  try {
    const { name, organization, email, phone, solution, message, sourcePage } = req.body;
    if (!name || !organization || !email || !phone || !solution) {
      return res.status(400).json({ error: "Please fill in all required fields." });
    }
    const routing = resolveInquiryRouting(solution);
    const created = await Inquiry.create({
      name,
      organization,
      email,
      phone,
      solution,
      message: message || "",
      sourcePage: sourcePage || "contact",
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

export default router;
