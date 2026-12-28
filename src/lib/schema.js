/* ════════════════════════════════════════════════════════════════
   Shared JSON-LD building blocks — single source of truth for the
   entity IDs every page's structured data references.
   ════════════════════════════════════════════════════════════════ */

import { MAIN_OFFICE, REGISTRATION } from "@/lib/offices";

export const ORG_ID = "https://ivoniz.com/#organization";
export const WEBSITE_ID = "https://ivoniz.com/#website";

/* Organization + LocalBusiness — rendered once, sitewide, in the
   root layout. Every page-level schema (Service, FAQ, WebPage, ...)
   references this entity by @id rather than redefining it. */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": ORG_ID,
  name: "Ivoniz LLP",
  legalName: REGISTRATION.legalName,
  // Registered name: IVONIZ LLP (Limited Liability Partnership). "Ivoniz" is the customer-facing brand.
  // Do not list other legal forms here: no "Pvt Ltd", "Private Limited" or "Technologies LLP".
  alternateName: "Ivoniz",
  foundingDate: REGISTRATION.incorporated,
  identifier: { "@type": "PropertyValue", propertyID: "LLPIN", value: REGISTRATION.llpin },
  slogan: "Web, app and digital growth company in Kozhikode (Calicut), Kerala",
  knowsAbout: [
    "Website development",
    "Mobile app development",
    "Digital marketing",
    "Search engine optimization",
    "Social media marketing",
    "Branding",
    "AI solutions",
  ],
  knowsLanguage: ["en", "ml"],
  description:
    "Ivoniz LLP is a technology and digital growth company in Kozhikode, Kerala, offering website development, mobile app development, digital marketing, branding, and AI solutions.",
  url: "https://ivoniz.com",
  logo: "https://ivoniz.com/icons/ivoniz-logo1.png",
  image: "https://ivoniz.com/icons/ivoniz-logo1.png",
  telephone: "+919645760023",
  email: "info@ivoniz.com",
  priceRange: "₹₹",
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+919645760023",
      contactType: "customer service",
      email: "info@ivoniz.com",
      areaServed: "IN",
      availableLanguage: ["en", "ml"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+918113847950",
      contactType: "sales",
      email: "sales@ivoniz.com",
      areaServed: "IN",
      availableLanguage: ["en", "ml"],
    },
  ],
  founder: {
    "@type": "Person",
    "@id": "https://ivoniz.com/about/founder#person",
    name: "Muhammed Anas",
    jobTitle: "Founder & Managing Director",
    url: "https://ivoniz.com/about/founder",
    image: {
      "@type": "ImageObject",
      url: "https://ivoniz.com/founder/founder-of-ivoniz.jpg",
      width: 800,
      height: 1000,
    },
  },
  // Registered office (also the main office): the same address and pin as the Google Business Profile, because Google matches the website to
  // the profile with them. The HiLITE workspace is not on the profile, so it is not listed here (src/lib/offices.js).
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: MAIN_OFFICE.hours.days,
    opens: MAIN_OFFICE.hours.opens,
    closes: MAIN_OFFICE.hours.closes,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: MAIN_OFFICE.street,
    addressLocality: MAIN_OFFICE.locality,
    addressRegion: "Kerala",
    postalCode: MAIN_OFFICE.postalCode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: MAIN_OFFICE.geo.latitude,
    longitude: MAIN_OFFICE.geo.longitude,
  },
  areaServed: [
    { "@type": "City", name: "Kozhikode", alternateName: "Calicut" },
    { "@type": "City", name: "Kochi", alternateName: "Cochin" },
    { "@type": "City", name: "Thrissur" },
    { "@type": "City", name: "Malappuram" },
    { "@type": "City", name: "Kannur" },
    { "@type": "State", name: "Kerala" },
    { "@type": "Country", name: "India" },
  ],
  hasMap: "https://maps.app.goo.gl/q6C1CnZSwnbcX2R47",
  sameAs: [
    "https://maps.app.goo.gl/q6C1CnZSwnbcX2R47",
    // Main Instagram account (owner's choice, 28 Dec 2026). @ivoniz.llp and
    // @ivoniz.media are left out so every profile points to one account.
    "https://www.instagram.com/ivoniz.official/",
    "https://www.facebook.com/profile.php?id=61579264607681",
    "https://www.linkedin.com/company/ivoniz-llp/",
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "Ivoniz LLP",
  url: "https://ivoniz.com",
  inLanguage: "en-IN",
  publisher: { "@id": ORG_ID },
};

/* Builds a WebPage (or subtype, e.g. ContactPage) schema for a single page. */
export function webPageSchema({ url, name, description, type = "WebPage" }) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

/* Builds a BreadcrumbList from an array of { name, url } steps,
   always starting from Home. */
export function breadcrumbSchema(steps) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://ivoniz.com/" },
      ...steps.map((step, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: step.name,
        item: step.url,
      })),
    ],
  };
}
