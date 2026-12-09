import nodemailer from "nodemailer";

export const ROUTING_MAP = {
  technoServices: {
    department: "Techno Services",
    recipients: ["info@technoindia.com", "victor@technoindia.com"]
  },
  technoCables: {
    department: "Techno Cables",
    recipients: ["nshankar@technocables.com", "genl@technocables.com"]
  }
};

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeaderValue(value = "") {
  return String(value).replace(/[\r\n]+/g, " ").trim();
}

/**
 * Determine which company division and email addresses receive the inquiry
 * based on the selected solution/service.
 */
export function resolveInquiryRouting(solution = "") {
  const normalized = String(solution).toLowerCase();
  if (normalized.includes("techno cables") || normalized.includes("cable")) {
    return ROUTING_MAP.technoCables;
  }
  return ROUTING_MAP.technoServices;
}

export function buildMailtoUrl(inquiry, recipients) {
  const subject = `[Website Inquiry] ${sanitizeHeaderValue(inquiry.solution)} - ${sanitizeHeaderValue(inquiry.organization)}`;
  const bodyLines = [
    `Name: ${inquiry.name}`,
    `Organization: ${inquiry.organization}`,
    `Email: ${inquiry.email}`,
    `Phone: ${inquiry.phone}`,
    `Requested Service: ${inquiry.solution}`,
    ``,
    `Project / Requirement Details:`,
    inquiry.message || "(No additional message provided)",
    ``,
    `Reference ID: ${inquiry._id}`
  ];
  return `mailto:${recipients.join(",")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
}

/**
 * Sends inquiry email via SMTP if SMTP_HOST / SMTP_USER / SMTP_PASS are configured.
 * If SMTP is not configured, returns pending_smtp with a pre-addressed mailto link
 * so the inquiry is safely recorded in MongoDB without failing.
 */
export async function sendInquiryEmail(inquiry) {
  const routing = resolveInquiryRouting(inquiry.solution);
  const mailtoUrl = buildMailtoUrl(inquiry, routing.recipients);

  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();

  if (!host || !user || !pass) {
    return {
      ...routing,
      emailStatus: "pending_smtp",
      emailMessageId: "",
      emailError: "",
      mailtoUrl
    };
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = String(process.env.SMTP_SECURE || "false").toLowerCase() === "true";

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass }
  });

  const subject = `[${routing.department} Inquiry] ${sanitizeHeaderValue(inquiry.solution)} — ${sanitizeHeaderValue(inquiry.organization)}`;
  const textBody = [
    `New Inquiry Submitted via Website`,
    `==================================`,
    `Reference ID : ${inquiry._id}`,
    `Department   : ${routing.department}`,
    `Service      : ${inquiry.solution}`,
    `Name         : ${inquiry.name}`,
    `Organization : ${inquiry.organization}`,
    `Email        : ${inquiry.email}`,
    `Phone        : ${inquiry.phone}`,
    ``,
    `Details:`,
    inquiry.message || "(No additional details provided)"
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; max-width: 640px; color: #171718;">
      <div style="background: #0a0838; color: #fff; padding: 18px 24px; border-bottom: 4px solid #e31837;">
        <h2 style="margin: 0; font-size: 18px;">${escapeHtml(routing.department)} &mdash; New Website Inquiry</h2>
      </div>
      <div style="padding: 20px 24px; border: 1px solid #e2e2e7;">
        <p><strong>Reference ID:</strong> ${escapeHtml(inquiry._id)}</p>
        <p><strong>Requested Service:</strong> ${escapeHtml(inquiry.solution)}</p>
        <p><strong>Name:</strong> ${escapeHtml(inquiry.name)}</p>
        <p><strong>Organization:</strong> ${escapeHtml(inquiry.organization)}</p>
        <p><strong>Email:</strong> <a href="mailto:${escapeHtml(sanitizeHeaderValue(inquiry.email))}">${escapeHtml(inquiry.email)}</a></p>
        <p><strong>Phone:</strong> ${escapeHtml(inquiry.phone)}</p>
        <hr style="border: none; border-top: 1px solid #e2e2e7; margin: 16px 0;" />
        <p><strong>Site Scope / Cable Specifications:</strong></p>
        <p style="white-space: pre-line; background: #f6f2ea; padding: 12px; border-radius: 4px;">${escapeHtml(inquiry.message || "(No additional details provided)")}</p>
      </div>
    </div>
  `;

  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM?.trim() || `"${routing.department} Web Portal" <${user}>`,
      to: routing.recipients.join(", "),
      replyTo: sanitizeHeaderValue(inquiry.email),
      subject,
      text: textBody,
      html: htmlBody
    });

    return {
      ...routing,
      emailStatus: "sent",
      emailMessageId: info.messageId || "",
      emailError: "",
      mailtoUrl
    };
  } catch (err) {
    console.error("[Mailer] SMTP send error:", err.message);
    return {
      ...routing,
      emailStatus: "failed",
      emailMessageId: "",
      emailError: err.message,
      mailtoUrl
    };
  }
}
