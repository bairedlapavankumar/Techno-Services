import mongoose from "mongoose";

const cableProductSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, required: true },
    category: {
      type: String,
      required: true,
      enum: ["coaxial", "control", "instrumentation", "cctv-data", "coaxial-cctv", "assemblies", "ex-stock"]
    },
    title: { type: String, required: true },
    eyebrow: { type: String, required: true },
    description: { type: String, required: true },
    keySpecs: [{ type: String }],
    tableTitle: { type: String, default: "" },
    tableHeaders: [{ type: String }],
    tableRows: [[{ type: String }]],
    notes: [{ type: String }],
    photoSlot: {
      file: { type: String, required: true },
      badge: { type: String, required: true },
      title: { type: String, required: true },
      hint: { type: String, default: "" }
    }
  },
  { timestamps: true }
);

export default mongoose.model("CableProduct", cableProductSchema);
