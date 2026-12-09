import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    organization: { type: String, required: true, trim: true, maxlength: 180 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    solution: { type: String, required: true, trim: true, maxlength: 180 },
    message: { type: String, default: "", trim: true, maxlength: 3000 },
    sourcePage: { type: String, default: "contact", trim: true, maxlength: 60 },
    department: { type: String, enum: ["Techno Services", "Techno Cables"], required: true },
    routedTo: [{ type: String }],
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new"
    },
    adminNotes: { type: String, default: "", trim: true, maxlength: 1000 },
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
