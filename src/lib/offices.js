/* Ivoniz LLP office locations: one source for the footer, Contact page,
   About page, chatbot and structured data.

   REGISTERED OFFICE (also the main office): the user confirmed on 28 Dec 2026
   that the mailing address on the Certificate of Incorporation (MCA record) is
   this Puthoor address. Same address and pin as the Google Business Profile
   (maps.app.goo.gl/q6C1CnZSwnbcX2R47).

   ADDITIONAL WORKSPACE: not a registered branch and not on the Google Business
   Profile, so it is shown on the site only and left out of the LocalBusiness
   address in src/lib/schema.js. */

const directions = (q) => `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;

export const MAIN_OFFICE = {
  id: "main",
  type: "Registered Office",
  short: "Puthoor, Palazhi, Kozhikode",
  lines: ["Puthoor, Payadimeethal, Puthoor,", "Palazhi, Kozhikode,", "Kerala 673019, India"],
  oneLine: "Puthoor, Payadimeethal, Puthoor, Palazhi, Kozhikode, Kerala 673019, India",
  street: "Puthoor, Payadimeethal, Puthoor, Palazhi",
  locality: "Kozhikode",
  postalCode: "673019",
  // The Google Business Profile listing: opens the verified place with its Directions button.
  maps: "https://maps.app.goo.gl/q6C1CnZSwnbcX2R47",
  geo: { latitude: 11.2480232, longitude: 75.8515881 },
  // Confirmed by the owner on 28 Dec 2026. Keep the same as the Google Business Profile.
  hours: { label: "Monday to Friday, 9:30 AM to 6:00 PM", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "18:00" },
};

export const WORKSPACE = {
  id: "workspace",
  type: "Additional Workspace",
  short: "HiLITE Business Park, Kozhikode",
  lines: ["7th Floor, Phase 1,", "HiLITE Business Park,", "Kozhikode, Kerala 673014, India"],
  oneLine: "7th Floor, Phase 1, HiLITE Business Park, Kozhikode, Kerala 673014, India",
  maps: directions("HiLITE Business Park, Kozhikode, Kerala 673014"),
};

export const OFFICES = [MAIN_OFFICE, WORKSPACE];

export const PHONE = { display: "+91 96457 60023", tel: "tel:+919645760023" };
export const EMAIL = "info@ivoniz.com";

/* From the Certificate of Incorporation (Form 16), as supplied by the company. Never add PAN or TAN here. */
export const REGISTRATION = {
  legalName: "IVONIZ LLP",
  llpin: "ADB-3273",
  incorporated: "2026-08-17",
  line: "IVONIZ LLP is a Limited Liability Partnership registered in India. LLPIN: ADB-3273.",
};
