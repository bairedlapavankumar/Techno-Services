const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiryPayload(body = {}) {
  const name = String(body.name || "").trim();
  const organization = String(body.organization || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const phone = String(body.phone || "").trim();
  const solution = String(body.solution || "").trim();
  const message = String(body.message || "").trim();
  const sourcePage = String(body.sourcePage || "contact").trim().slice(0, 60);

  if (name.length < 2 || name.length > 120) {
    return { error: "Please provide a valid full name (2–120 characters)." };
  }
  if (organization.length < 2 || organization.length > 180) {
    return { error: "Please provide a valid organization or agency name." };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { error: "Please provide a valid work email address." };
  }
  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 7 || phone.length > 40) {
    return { error: "Please provide a valid contact phone number (at least 7 digits)." };
  }
  if (solution.length < 3 || solution.length > 180) {
    return { error: "Please select a valid solution or cable category." };
  }
  if (message.length > 3000) {
    return { error: "Message must not exceed 3,000 characters." };
  }

  return {
    data: { name, organization, email, phone, solution, message, sourcePage }
  };
}

export function validateLoginPayload(body = {}) {
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");

  if (!EMAIL_REGEX.test(email)) {
    return { error: "Please enter a valid email address." };
  }
  if (password.length < 6 || password.length > 128) {
    return { error: "Password must be between 6 and 128 characters." };
  }

  return { data: { email, password } };
}
