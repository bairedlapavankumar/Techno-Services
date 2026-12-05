import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    organization: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    solution: { type: String, required: true, trim: true },
    message: { type: String, default: "", trim: true },
    sourcePage: { type: String, default: "contact" },
    department: { type: String, enum: ["Techno Services", "Techno Cables"], required: true },
    routedTo: [{ type: String }],
    emailStatus: {
      type: String,
      enum: ["sent", "pending_smtp", "failed"],
      default: "pending_smtp"
    },
    emailMessageId: { type: String, default: "" },
    emailError: { type: String, default: "" }
  },
  { timestamps: true }
);

export default mongoose.model("Inquiry", inquirySchema);
