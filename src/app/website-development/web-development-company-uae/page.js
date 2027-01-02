import Link from "next/link";
import LandingPage, { landingMetadata, LINK, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import { WP_DUBAI_RANGE, WOO_PACKAGES, CATALOGUE_PACKAGES, PORTAL_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/web-development-company-uae
   Semrush UAE export (27 Nov 2026):
     web development company uae      720  KD 25
     web development services in uae  260  KD 37
     website development cost in uae  170  KD 14 (blog article owns it)
     responsive web design uae        110  KD 10
   Ubersuggest UAE (14 Dec 2026):
     web design company sharjah       390  SD 8   CPC $8.30
     web design company in ajman      20   SD 9
   Split: /website-development-company-dubai owns Dubai, the Abu Dhabi page
   owns Abu Dhabi. This page owns "UAE" and Sharjah + Northern Emirates.
   No UAE office: said plainly. Not in menu/footer.
   ════════════════════════════════════════════════════════════════ */

const W = "/website-development";
const PATH = `${W}/web-development-company-uae`;

const page = {
  url: `https://ivoniz.com${PATH}`,
  title: "Website Development for UAE Businesses | Ivoniz, Kerala",
  ogTitle: "Website Development for UAE Businesses | Ivoniz, Kerala",
  description:
    "Websites, product catalogues and stores for UAE businesses, built remotely from Kerala. See UAE client work, plan your emirates and languages, and get an AED quote.",
  schemaName: "Web Development Services for UAE Businesses",
  pageName: "Website Development for UAE Businesses | Ivoniz, Kerala",
  serviceType: "Web development",
  areaServed: [{ "@type": "Country", name: "United Arab Emirates" }, { "@type": "City", name: "Sharjah" }, { "@type": "City", name: "Ajman" }, { "@type": "City", name: "Ras Al Khaimah" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "Web Development for the UAE", href: PATH },
  ],
  label: "Sharjah · Ajman · Ras Al Khaimah · All Emirates",
  h1: "Web Development",
  h1Outline: "for UAE Businesses",
  intro: (
    <>
      Plenty of UAE companies trade from Sharjah, Ajman or a free zone and sell well beyond it. Their website should say
      exactly where they work. We build websites, online stores and portals for UAE businesses from our office in
      Kozhikode, Kerala. We don&apos;t have a UAE office. You get a written quote in AED and live UAE sites to check first.
    </>
  ),
  cta: "Get a UAE Website Quote",
  waMessage: "Hi Ivoniz, I need a website for my company in the UAE. We're based in: ",
  cards: {
    label: "Services",
    heading: "Web development services in the UAE",
    intro: "Prices shown are our estimates of the UAE market, as a guide. They aren't quotes.",
    items: [
      { t: "Business websites", d: "For trading, contracting and service companies: clear services, the areas you cover, and call and WhatsApp buttons that are tracked.", meta: WP_DUBAI_RANGE, href: `${W}/wordpress-website-development` },
      { t: "Product catalogues", d: "For wholesalers and suppliers whose buyers want a quotation, not a cart.", meta: CATALOGUE_PACKAGES[0].aed, href: `${W}/catalogue-website-development` },
      { t: "Online stores", d: "AED prices, VAT on invoices and delivery charges by emirate, on Shopify or WooCommerce.", meta: WOO_PACKAGES[0].aed, href: `${W}/ecommerce-website-development/ecommerce-website-development-dubai` },
      { t: "Portals and web apps", d: "Customer logins, dealer orders, approvals and dashboards, built one phase at a time.", meta: PORTAL_PACKAGES[0].aed, href: `${W}/web-application-development-dubai` },
      { t: "Arabic versions", d: "Right-to-left pages with their own addresses, added to a new site or the one you have.", meta: "Quoted by number of pages", href: `${W}/arabic-website-development` },
      { t: "Maintenance", d: "Updates, backups, security checks and small changes, including sites another company built.", meta: WOO_PACKAGES[3].aed, href: `${W}/website-maintenance-services` },
    ],
  },
  notes: {
    label: "Built for the UAE",
    heading: "What we plan for on every UAE site",
    items: [
      ["The emirates you actually serve", "Delivery areas, branches and service coverage written out plainly. Customers want to know if you'll come to them, and Google needs the same information."],
      ["Responsive design for phones", "The phone layout comes first, then the desktop one. We test on real handsets with mobile data, not only on office Wi-Fi."],
      ["Licence details that build trust", "Your trade name, licence and contact details shown where a cautious buyer will look, matching what's on your trade licence."],
      ["VAT and e-invoicing", "If you're VAT-registered, your store adds 5% VAT where it applies and issues proper invoices. The UAE is also phasing in e-invoicing between businesses, so if your site creates invoices, we plan how they'll reach your accounting system."],
      ["Enquiries you can count", "Calls, WhatsApp taps and forms recorded in Google Analytics, so you know which pages bring work."],
      ["Everything in your name", "Domain, hosting and admin accounts belong to your company. If you change supplier, you take it all with you."],
    ],
    footer: (
      <>
        For e-invoicing dates and who has to comply, check the{" "}
        <a href="https://mof.gov.ae/en/about-us/initiatives/einvoicing/" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>UAE Ministry of Finance</a> or ask your tax adviser.
      </>
    ),
  },
  proof: {
    label: "Our UAE Work",
    heading: "UAE companies we've built websites for",
    intro: "A water supplier delivering in Dubai, Sharjah and Ajman, a general trading company and a business consultancy. All three are live, so open them on your phone.",
    slugs: ["sky-pure-water", "elnyca-solutions", "capitalcore"],
    footer: <>Details of each project: <Link href="/works/sky-pure-water" className={LINK_DARK}>Sky Pure Water</Link>, <Link href="/works/elnyca-solutions" className={LINK_DARK}>Elnyca</Link> and <Link href="/works/capitalcore" className={LINK_DARK}>CapitalCore</Link> case studies. Are you an agency with UAE clients? See our <Link href="/offshore-development-partner" className={LINK_DARK}>offshore development partnership</Link>.</>,
  },
  extra: (
    <MarketTable
      label="By Emirate"
      heading="Where is your business based?"
      intro="The build is similar across the UAE. What changes is who you compete with online and which customers you want."
      cols={["Based in", "What we'd focus on", "Start here"]}
      rows={[
        ["Sharjah", "Catalogue and enquiry pages, and a clear statement of which other emirates you deliver to", <Link key="s" href="#quote" className={LINK_DARK}>Get a quote</Link>],
        ["Ajman, Umm Al Quwain", "A small, fast site with service areas, prices where possible and WhatsApp", <Link key="a" href="#quote" className={LINK_DARK}>Get a quote</Link>],
        ["Ras Al Khaimah, Fujairah", "Enough detail for buyers who may never visit you: products, capacity, photos and documents", <Link key="r" href="#quote" className={LINK_DARK}>Get a quote</Link>],
        ["Dubai", "Standing out in a crowded search market, often in two languages", <Link key="d" href={`${W}/website-development-company-dubai`} className={LINK_DARK}>Web design company for Dubai</Link>],
        ["Abu Dhabi, Al Ain", "Corporate and supplier sites that show credentials clearly", <Link key="ad" href={`${W}/web-development-company-abu-dhabi`} className={LINK_DARK}>Web development for Abu Dhabi</Link>],
      ]}
    />
  ),
  costs: {
    label: "Cost",
    heading: "Website development cost in the UAE",
    intro: "These are our own estimates of market prices, not published figures or quotes. Use them to question a price that looks far too low or too high.",
    cols: ["Project", "Estimated range", "Covers"],
    rows: [
      ["Business website", WP_DUBAI_RANGE, "Business pages, enquiry form, WhatsApp, basic SEO"],
      ["Product catalogue", CATALOGUE_PACKAGES[0].aed, CATALOGUE_PACKAGES[0].note],
      ["Starter store", WOO_PACKAGES[0].aed, WOO_PACKAGES[0].note],
      ["Business store", WOO_PACKAGES[1].aed, WOO_PACKAGES[1].note],
      ["Basic portal", PORTAL_PACKAGES[0].aed, PORTAL_PACKAGES[0].note],
    ],
    footer: (
      <>
        What pushes the price up or down, plus yearly costs: <Link href="/blog/website-development-cost-dubai-uae" className={LINK}>UAE website cost guide</Link>.
      </>
    ),
  },
  process: {
    heading: "Working with a remote team",
    aside: (
      <>
        Still comparing? Use the <Link href="/blog/how-to-choose-web-design-company-dubai" className={LINK}>12 checks before you sign</Link>, on us too.
      </>
    ),
    steps: [
      ["Call in Gulf time", "Your customers, the emirates you serve and what the site must bring in."],
      ["Scope and price in AED", "Pages, features, dates and yearly costs in one document."],
      ["Design review", "Phone and desktop screens on a private link, for you to comment on and approve."],
      ["Build and test", "Forms, WhatsApp, VAT and payments tested before anyone else sees the site."],
      ["Launch and handover", "Accounts in your name, Google set up, and a short training call."],
    ],
  },
  scope: {
    heading: "Plan a website for the emirates you actually serve",
    paras: [
      "For a UAE-wide company website, distinguish your business address from your service area. Tell us which emirates you serve, which services or products need their own pages, and whether customers should request a quote or order online.",
      "CapitalCore in Sharjah is an existing UAE project: its website explains company setup packages and services and provides phone, email and WhatsApp contact paths. This is project evidence, not a claim that Ivoniz has a UAE office.",
    ],
    links: [
      ["CapitalCore: Sharjah business setup website case study", "/works/capitalcore"],
      ["Website design for Dubai businesses", "/website-development/website-development-company-dubai"],
      ["Explore our website development service", "/website-development"],
      ["Request a UAE website quote", "#quote"],
    ],
  },
  form: {
    label: "Quote in AED",
    heading: "Tell us what you need",
    text: "Where you're based, which emirates you serve and what the site should do. We reply with questions, then a written quote in AED.",
    aside: "Team in Kozhikode, Kerala. No office in the UAE.",
    props: {
      idPrefix: "uae",
      subject: "UAE website",
      leadType: "website_uae",
      location: "website_uae_form",
      question: "What do you need?",
      messageHint: "Your business, the emirates you serve, and a website you like.",
      types: [
        { id: "business", label: "Business website" },
        { id: "catalogue", label: "Product catalogue" },
        { id: "store", label: "Online store" },
        { id: "portal", label: "Portal / web app" },
        { id: "redesign", label: "Redesign" },
        { id: "unsure", label: "Not sure yet" },
      ],
      places: ["Sharjah", "Ajman", "Ras Al Khaimah", "Other Northern Emirates", "Dubai", "Abu Dhabi", "Outside the UAE"],
      country: "UAE",
      phonePlaceholder: "+971 …",
    },
  },
  faqHeading: "Web development in the UAE: questions",
  faqs: [
    { q: "Are you a web development company based in the UAE?", a: "No. We're a web development company in Kozhikode, Kerala, India, with no UAE office. We work with UAE companies by video call and WhatsApp in Gulf time, and you can open the live UAE sites we've built on this page." },
    { q: "How much does website development cost in the UAE?", a: `By our estimate of the market, a business website costs ${WP_DUBAI_RANGE}, a starter online store ${WOO_PACKAGES[0].aed} and a basic portal ${PORTAL_PACKAGES[0].aed}. We send a written AED quote once we know your pages and features.` },
    { q: "Do you do web design for companies in Sharjah and Ajman?", a: "Yes, remotely. One of our clients, Sky Pure Water, supplies customers in Dubai, Sharjah and Ajman, and its website is linked on this page." },
    { q: "Can you build a website for a free zone company?", a: "Yes. The website work is the same. We show the trade name and licence details your company holds, and you confirm that the activities and areas described match your licence before launch." },
    { q: "Is responsive design included?", a: "Yes, on every site. Pages are designed for phones first and tested on real devices before launch." },
    { q: "Why choose a company in Kerala over one in the UAE?", a: "Choose a local agency if you need regular meetings in person. Choose us if you're comfortable working by call and WhatsApp and want to deal directly with the people building the site, with a written scope." },
  ],
  relatedSlugs: ["best-web-development-company-uae", "website-development-uae-rules", "website-development-cost-dubai-uae", "dubai-company-website-checklist", "trustworthy-website-uae", "whatsapp-business-uae"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
