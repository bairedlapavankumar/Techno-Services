import mongoose from "mongoose";

const clientSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    department: { type: String, required: true },
    city: { type: String, required: true },
    sector: { type: String, required: true, enum: ["defence", "energy", "industrial"] },
    sectorLabel: { type: String, required: true },
    logoPath: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Client", clientSchema);
