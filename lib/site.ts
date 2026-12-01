export const SITE = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "AfriRemote Hub",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
  tagline: "Remote tech jobs, fellowships and scholarships for Africans",
  description:
    "Remote tech jobs, fellowships, internships, scholarships and funding for Nigerians and Africans, updated daily. Every listing names its source and links to it.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || "",
  newsletterAction: process.env.NEXT_PUBLIC_NEWSLETTER_ACTION || "",
  sponsorEmail: process.env.SPONSOR_EMAIL || "",
};
