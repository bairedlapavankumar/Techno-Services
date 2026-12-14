export const HEAD_OFFICE_ADDRESS =
  "9-1-164, 4th Floor, Amsri Plaza, S.D. Road, Secunderabad - 500 003, India";

function resolveMapDestination(address = "") {
  const normalized = String(address).toLowerCase();
  if (normalized.includes("amsri plaza")) {
    return "Amsri Plaza, Sarojini Devi Rd, Regimental Bazaar, Shivaji Nagar, Secunderabad, Telangana 500003";
  }
  if (normalized.includes("mittal towers")) {
    return "Mittal Towers, M.G. Road, Bengaluru, Karnataka 560001, India";
  }
  if (normalized.includes("dwarakanagar")) {
    return "Satya Sreedevi Enclave, Dwarakanagar 3rd Lane, Visakhapatnam, Andhra Pradesh 530016, India";
  }
  return String(address).trim();
}

export function getGoogleMapsDirectionsUrl(address = HEAD_OFFICE_ADDRESS) {
  const destination = resolveMapDestination(address);
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
}
