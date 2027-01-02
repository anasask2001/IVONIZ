import Link from "next/link";
import LandingPage, { landingMetadata, LINK, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import { WP_DUBAI_RANGE, WP_PACKAGES, WOO_PACKAGES, PORTAL_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/website-development-company-qatar
   Targets: website development company in qatar / web design qatar /
   ecommerce website qatar (volumes not verified in this batch).
   Proof: Gaming Qatar (lib/clients.js — Shopify store, mygamehobbies.qa).
   Prices: costs.js has AED/INR only → shown as Gulf market ranges in AED;
   quotes in QAR or USD. No Qatar office. Payment gateways kept general.
   Not in menu/footer.
   ════════════════════════════════════════════════════════════════ */

const PAGE_URL = "https://ivoniz.com/website-development/website-development-company-qatar";
const W = "/website-development";

const page = {
  url: PAGE_URL,
  title: "Website Development for Qatar & Doha | Ivoniz, Kerala",
  ogTitle: "Website Development for Qatar & Doha | Ivoniz, Kerala",
  description:
    "Websites and online stores for Qatar businesses, delivered remotely from Kerala. See the Gaming Qatar Shopify project and request a written quote in QAR or USD.",
  schemaName: "Website Development Company for Qatar Businesses",
  pageName: "Website Development for Qatar & Doha | Ivoniz, Kerala",
  serviceType: "Website development",
  areaServed: [{ "@type": "City", name: "Doha" }, { "@type": "Country", name: "Qatar" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "Websites for Qatar", href: `${W}/website-development-company-qatar` },
  ],
  label: "Websites · Online Stores · Doha and Qatar",
  h1: "Website Development Company",
  h1Outline: "for Qatar Businesses",
  intro: (
    <>
      We design and build websites and online stores for businesses in Doha and across Qatar, in English and Arabic.
      One of them is Gaming Qatar, a Shopify store for consoles and gaming accessories. Our team works from Kozhikode,
      Kerala; we have no office in Qatar and run projects remotely in Gulf time.
    </>
  ),
  introLinks: [["Website development services and delivery process", "/website-development"]],
  cta: "Discuss Your Qatar Website Project",
  waMessage: "Hi Ivoniz, I need a website for my business in Qatar.",
  cards: {
    label: "What We Build",
    heading: "Websites for Qatar businesses",
    items: [
      { t: "Company websites", d: "Clear, fast sites for trading, contracting, consulting and service firms, built around enquiries by call, WhatsApp and form." },
      { t: "Online stores", d: "Shopify and WooCommerce stores with local delivery options, payment set up for Qatar, and product pages that sell.", href: `${W}/ecommerce-website-development` },
      { t: "Arabic and bilingual sites", d: "Right-to-left Arabic pages designed properly, not just mirrored, with a language switch that keeps your place.", href: `${W}/arabic-website-development` },
      { t: "Product catalogues", d: "Catalogue sites for suppliers and distributors, with enquiry buttons instead of checkout.", href: `${W}/catalogue-website-development` },
      { t: "Portals and web apps", d: "Customer logins, dealer ordering and internal tools for businesses outgrowing spreadsheets.", href: `${W}/web-application-development-dubai` },
      { t: "Maintenance", d: "Updates, backups, security and small changes after launch.", href: `${W}/website-maintenance-services` },
    ],
  },
  notes: {
    label: "Built for Qatar",
    heading: "What a Qatar website needs to get right",
    items: [
      ["Mobile first", "Most of your visitors will be on phones. Pages are designed for mobile first and kept fast on mobile data."],
      ["WhatsApp as the main contact", "A WhatsApp button on every page, with pre-filled messages so you know which page the customer came from."],
      ["Prices in QAR", "Stores show prices in Qatari riyal, with delivery zones and charges set up for where you deliver."],
      ["Payment that works locally", "We set up a payment gateway that supports Qatar-based businesses and your bank, confirmed during scoping."],
      ["Found on Google in Qatar", "Clean structure, Google Business Profile and Search Console set up so you can be found for searches in Qatar."],
      ["Accounts in your name", "Domain, hosting and store accounts belong to your company, not to us."],
    ],
    footer: (
      <>
        Planning for more than one Gulf country? Read <Link href="/blog/website-for-saudi-arabia-qatar-gcc" className={LINK_DARK}>websites for Saudi Arabia, Qatar and the GCC</Link>.
      </>
    ),
  },
  proof: {
    label: "Our Work in the Gulf",
    heading: "Gulf websites we've built",
    intro: "Gaming Qatar is our Qatar client; the others are live sites for UAE and Saudi businesses.",
    slugs: ["gaming-qatar", "elnyca-solutions", "capitalcore", "technical-trade-co", "sky-pure-water"],
    footer: <>More detail on each project: <Link href="/works" className={LINK_DARK}>case studies</Link>. Are you an agency or IT company in Qatar? See our <Link href="/offshore-development-partner" className={LINK_DARK}>offshore development partnership</Link>.</>,
  },
  extra: (
    <MarketTable
      label="Scope"
      heading="Company website, catalogue or online store?"
      intro="The right type depends on how your customers in Qatar buy. Deciding this first keeps the quote accurate."
      cols={["How you sell", "What we'd suggest", "What we need from you"]}
      rows={[
        ["Customers call or message before they buy", "Company website with a page for each service", "Your services, the areas you cover and who answers enquiries"],
        ["Buyers ask for a price on many products", "Product catalogue with enquiry buttons", "A product list with categories, photos and data sheets"],
        ["Customers pay online", "Online store with QAR prices and delivery zones", "Products, prices, delivery areas and your payment provider"],
        ["Dealers or clients need their own login", "Portal or web app", "Who logs in, and what each person should see or do"],
      ]}
      footer={<>See a live example of the third type: our <Link href="/works/gaming-qatar" className={LINK_DARK}>Gaming Qatar case study</Link>, a Shopify store in English and Arabic.</>}
    />
  ),
  costs: {
    label: "Cost",
    heading: "What a website costs for a Qatar business",
    intro: "Typical Gulf market ranges, shown in AED as a guide. We send quotes in QAR or USD.",
    cols: ["Website", "Typical range (AED)", "Includes"],
    rows: [
      ["Company website", WP_DUBAI_RANGE, "Business pages, enquiry and WhatsApp, basic SEO"],
      [WOO_PACKAGES[0].label, WOO_PACKAGES[0].aed, WOO_PACKAGES[0].note],
      [WOO_PACKAGES[1].label, WOO_PACKAGES[1].aed, WOO_PACKAGES[1].note],
      [PORTAL_PACKAGES[0].label, PORTAL_PACKAGES[0].aed, PORTAL_PACKAGES[0].note],
    ],
    footer: (
      <>
        How Gulf website prices are built up: <Link href="/blog/website-development-cost-dubai-uae" className={LINK}>website development cost guide</Link>.
      </>
    ),
  },
  process: {
    heading: "How a Qatar website project runs",
    steps: [
      ["Call and brief", "Your business, customers, languages and what the site must do."],
      ["Written quote", "Pages, features and timeline in writing, in QAR or USD."],
      ["Design", "Mobile and desktop designs you review and approve."],
      ["Build and content", "English and Arabic pages, store setup, WhatsApp and tracking."],
      ["Launch", "Domain and accounts in your name, Google set up, your team trained."],
    ],
  },
  scope: {
    heading: "Scope a Qatar website around enquiries or online orders",
    paras: [
      "For a Doha service business, start with service pages and the call, WhatsApp or enquiry action each page should support. For a Qatar store, establish product categories, QAR pricing, delivery areas and payment-provider eligibility before choosing the platform.",
      "Gaming Qatar is our existing Shopify project in Qatar. The store has English and Arabic, QAR prices, product categories, accounts and checkout. These are delivered features; we do not claim sales or conversion results.",
      "Tell us your city or service area, whether you need a company site or store, and who will review Arabic content. Our team works remotely from Kerala, with a written quote in QAR or USD.",
    ],
    links: [
      ["Gaming Qatar: bilingual Shopify store case study", "/works/gaming-qatar"],
      ["Business website development services", "/website-development"],
      ["Compare ecommerce website development options", "/website-development/ecommerce-website-development"],
      ["Request a Qatar website quote", "#quote"],
    ],
  },
  form: {
    heading: "Tell us about your Qatar business",
    text: "What you do, who your customers are, and whether you need Arabic or an online store. We reply with questions and a written quote.",
    aside: "Our team is in Kozhikode, Kerala. No office in Qatar; calls and WhatsApp in Gulf time.",
    props: {
      idPrefix: "qa",
      subject: "website for Qatar",
      leadType: "website_qatar",
      location: "website_qatar_form",
      question: "What do you need?",
      messageHint: "Your business, whether you sell online, and if you need Arabic.",
      types: [
        { id: "company", label: "Company website" },
        { id: "store", label: "Online store" },
        { id: "catalogue", label: "Product catalogue" },
        { id: "redesign", label: "Redesign" },
        { id: "unsure", label: "Not sure yet" },
      ],
      places: ["Doha", "Al Rayyan", "Lusail", "Elsewhere in Qatar", "Outside Qatar"],
      country: "Qatar",
      phonePlaceholder: "+974 …",
    },
  },
  faqHeading: "Websites in Qatar: questions",
  faqs: [
    { q: "Do you build websites for businesses in Qatar?", a: "Yes. We've built Gaming Qatar's Shopify store and work with Gulf businesses remotely, in English and Arabic, with calls in Gulf time." },
    { q: "How much does a website cost in Qatar?", a: `As typical Gulf market ranges, a company website costs about ${WP_DUBAI_RANGE} and a starter online store ${WOO_PACKAGES[0].aed}. We send a written quote in QAR or USD after a short call.` },
    { q: "Do you have an office in Qatar?", a: "No. Our team is in Kozhikode, Kerala, India, and works with Qatar businesses remotely." },
    { q: "Can you build an Arabic website?", a: "Yes. We build Arabic-only and bilingual English–Arabic sites with proper right-to-left layouts." },
    { q: "Shopify or WooCommerce for a Qatar store?", a: "Shopify is quicker to run with less maintenance; WooCommerce gives more control and no platform subscription. We recommend one after checking your products, payment needs and who will manage the store." },
    { q: "Who owns the website?", a: "Your company does: the domain, hosting, store account and content are set up in your name." },
    { q: "Do you do web design for businesses in Doha?", a: "Yes. We design and build websites for Doha businesses remotely: you review mobile and desktop designs on a private link, and we talk on WhatsApp or video calls in Gulf working hours." },
    { q: "How long does a website take for a Qatar business?", a: `As a guide, a starter business site takes ${WP_PACKAGES[0].time}, a larger company website ${WP_PACKAGES[1].time}, and a site with a custom design, several languages or advanced features ${WP_PACKAGES[2].time}. Arabic content and approvals usually decide the timeline.` },
    { q: "How do I choose a website development company in Qatar?", a: "Send the same written brief to three or four companies, check live websites they've built, and compare the quotes line by line: pages, Arabic, features, hosting, support and who owns the accounts. Ask the same questions of us." },
  ],
  relatedSlugs: ["website-for-saudi-arabia-qatar-gcc", "best-web-development-company-uae", "arabic-english-bilingual-website-guide", "best-ecommerce-platform-uae", "web-development-company-dubai-contact", "who-owns-your-website-domain-hosting"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
