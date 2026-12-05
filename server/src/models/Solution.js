import mongoose from "mongoose";

const solutionSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, required: true },
    eyebrow: { type: String, required: true },
    tabLabel: { type: String, required: true },
    title: { type: String, required: true },
    summary: { type: String, required: true },
    highlights: [{ type: String }],
    specColumns: [
      {
        heading: { type: String, required: true },
        items: [{ type: String }]
      }
    ],
    photoSlot: {
      file: { type: String, required: true },
      badge: { type: String, required: true },
      title: { type: String, required: true },
      hint: { type: String, default: "" }
    },
    detailRoute: { type: String, default: "/solutions" }
  },
  { timestamps: true }
);

export default mongoose.model("Solution", solutionSchema);
