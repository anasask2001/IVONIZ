import Link from "next/link";
import LandingPage, { landingMetadata, LINK, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import { WP_DUBAI_RANGE, WOO_PACKAGES, CATALOGUE_PACKAGES, PORTAL_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/website-development-company-saudi-arabia
   Ubersuggest, KSA (locId 2682), 14 Dec 2026 — Semrush had no API units:
   English: web design saudi arabia 140 (SD 30, CPC $31.52) · web development
     company in riyadh 110 (SD 28) · web design company riyadh 70 (SD 32) ·
     website design company in jeddah 70 (SD 14) · website development company
     in saudi arabia 50 (SD 22, $6.61) · web design company in saudi arabia
     50 (SD 14, $13.18)
   Arabic (much larger): تصميم متجر الكتروني 590 (SD 17) · شركة تصميم مواقع
     480 (SD 7, $7.82) · شركة تصميم مواقع في الرياض 320 (SD 9). An Arabic
     page needs native-written copy → NOT built here.
   Angle: English-searching B2B buyers. Proof: Technical Trade Co., Al Khobar.
   Law: E-Commerce Law arts. 2, 6, 8, 13 (MISA English translation); ZATCA.
   No Saudi office. Not in menu/footer.
   ════════════════════════════════════════════════════════════════ */

const W = "/website-development";
const PATH = `${W}/website-development-company-saudi-arabia`;

const page = {
  url: `https://ivoniz.com${PATH}`,
  title: "Website Development for Saudi Arabia | Ivoniz, Kerala",
  ogTitle: "Website Development for Saudi Arabia | Ivoniz, Kerala",
  description:
    "Company and catalogue websites for Saudi businesses, built remotely from Kerala. See Technical Trade Co. in Al Khobar and request a written quote in SAR or USD.",
  schemaName: "Website Development Company for Saudi Arabian Businesses",
  pageName: "Website Development for Saudi Arabia | Ivoniz, Kerala",
  serviceType: "Website development",
  areaServed: [{ "@type": "City", name: "Riyadh" }, { "@type": "City", name: "Jeddah" }, { "@type": "City", name: "Al Khobar" }, { "@type": "Country", name: "Saudi Arabia" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "Websites for Saudi Arabia", href: PATH },
  ],
  label: "Riyadh · Jeddah · Eastern Province",
  h1: "Website Development Company",
  h1Outline: "for Saudi Arabia",
  intro: (
    <>
      When you quote for work in Riyadh or Jeddah, the buyer can look you up before replying. They should find your
      products, your certificates and a company profile they can forward. We build that kind of website, and online
      stores, in Arabic and English. Technical Trade Co. in Al Khobar is one we built. Our team is in Kozhikode, Kerala;
      we have no office in Saudi Arabia.
    </>
  ),
  introLinks: [["Website development services and delivery process", "/website-development"]],
  cta: "Discuss Your Saudi Website Project",
  waMessage: "Hi Ivoniz, I need a website for my company in Saudi Arabia.",
  cards: {
    label: "What We Build",
    heading: "Websites for companies selling in Saudi Arabia",
    items: [
      { t: "Supplier and contractor sites", d: "Products, sectors, certifications and a downloadable company profile, set out for buyers who compare vendors.", href: `${W}/catalogue-website-development` },
      { t: "Arabic and English sites", d: "Two complete versions, each with its own pages and a layout that runs the right way, so neither language feels like an afterthought.", href: `${W}/arabic-website-development` },
      { t: "Online stores", d: "SAR prices with 15% VAT where it applies, mada through a gateway that supports it, and the store details Saudi law asks you to show.", href: `${W}/ecommerce-website-development` },
      { t: "Portals", d: "Vendor, dealer or customer logins for documents, orders and approvals.", href: `${W}/web-portal-development` },
      { t: "Company websites", d: "For consultancies, clinics and service firms that need to look established and be easy to contact.", href: `${W}/wordpress-website-development` },
      { t: "Redesign", d: "An old English-only site rebuilt with Arabic, better phone layouts and redirects from the old pages.", href: `${W}/website-redesign` },
    ],
  },
  notes: {
    label: "Built for Saudi Arabia",
    heading: "What a Saudi website has to cover",
    intro: "If you sell online to consumers in the Kingdom, the E-Commerce Law can apply even when your business is outside it. These are the parts that affect the website.",
    items: [
      ["Who you are", "Online stores must show their name and address, contact details and commercial registration number if they have one. A store registered with an e-shop authentication body is exempt from the name and address part."],
      ["A proper invoice", "Customers must get an itemised invoice with the total price, taxes, any delivery fees, and the date and place of delivery. We set up order emails and invoices to match."],
      ["Seven-day cancellation", "Consumers can generally cancel within seven days of receiving an unused product, with exceptions such as custom-made items. Your returns page should explain how."],
      ["ZATCA e-invoicing", "Saudi Arabia has rolled out e-invoicing in phases. If it applies to you, we plan how the website passes orders to your compliant invoicing system."],
      ["mada at checkout", "mada is the national debit network. Check that a gateway supports it, and supports your type of business, before choosing a platform."],
      ["Arabic from a native speaker", "We build the Arabic pages; the words come from your team or a translator you choose. Machine translation is easy to spot and costs you trust."],
    ],
    footer: (
      <>
        These rules are due to change. Saudi Arabia has approved a{" "}
        <a href="https://www.argaam.com/en/article/articledetail/id/1952652" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>new Consumer Protection Law</a>{" "}
        that will replace the E-Commerce Law, and lawyers expect it to take effect in late May 2027. Check the position before you launch.{" "}
        Sources: <a href="https://misa.gov.sa/app/uploads/2025/07/E-Commerce-Law.pdf" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>Saudi E-Commerce Law (English translation)</a>,{" "}
        <a href="https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>ZATCA e-invoicing</a> and a{" "}
        <a href="https://lawyersiddiqui.com/en/insights/consumer-protection-law-saudi-arabia" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>law firm&apos;s summary of the new law</a>. This is a summary, not legal advice.
      </>
    ),
  },
  proof: {
    label: "Our Work",
    heading: "Built for an Al Khobar supplier",
    intro: "Technical Trade Co. supplies telecom, networking and industrial materials. Its site has a product catalogue, ISO certifications, a careers page and a company profile to download. The other two are Gulf projects in Dubai and Qatar.",
    slugs: ["technical-trade-co", "elnyca-solutions", "gaming-qatar"],
    footer: <>How the Al Khobar project was set out: <Link href="/works/technical-trade-co" className={LINK_DARK}>Technical Trade Co. case study</Link>. Are you an agency with Saudi clients? See our <Link href="/offshore-development-partner" className={LINK_DARK}>offshore development partnership</Link>.</>,
  },
  extra: (
    <MarketTable
      label="Language"
      heading="Arabic, English or both?"
      intro="We checked Ubersuggest's estimates for Saudi Arabia in December 2026. They show more searches for a web design company in Arabic than in English. Your own customers may search the same way, so it's worth checking before you decide."
      cols={["Who you sell to", "What we'd suggest", "Why"]}
      rows={[
        ["Saudi consumers", "Arabic first, English second", "English-only pages can't appear for what people type in Arabic"],
        ["Companies and procurement teams", "Both, with equal content", "Several people may read the site before an order, and not all in the same language"],
        ["Multinationals and contractors", "English first, main pages in Arabic", "English does the daily work; Arabic covers local partners and customers"],
      ]}
      footer={<>More on planning the second language: <Link href="/blog/arabic-english-bilingual-website-guide" className={LINK_DARK}>Arabic and English website guide</Link>.</>}
    />
  ),
  costs: {
    label: "Cost",
    heading: "What to budget for a Saudi website",
    intro: "We have no reliable published average for Saudi Arabia, so these are our own estimates of UAE market prices, not published figures or quotes, as a guide to scale. Your written quote can be in SAR or USD.",
    cols: ["Project", "UAE estimate", "Covers"],
    rows: [
      ["Company website", WP_DUBAI_RANGE, "Business pages, enquiry form, WhatsApp, basic SEO"],
      ["Supplier catalogue", CATALOGUE_PACKAGES[1].aed, CATALOGUE_PACKAGES[1].note],
      ["Online store", WOO_PACKAGES[1].aed, WOO_PACKAGES[1].note],
      ["Basic portal", PORTAL_PACKAGES[0].aed, PORTAL_PACKAGES[0].note],
    ],
    footer: (
      <>
        Selling only inside Saudi Arabia? Compare local platforms such as Salla and Zid before paying for a custom store. See our{" "}
        <Link href="/blog/website-for-saudi-arabia-qatar-gcc" className={LINK}>guide to Saudi Arabia and the GCC</Link>.
      </>
    ),
  },
  process: {
    heading: "How a Saudi project runs",
    steps: [
      ["Call in Saudi time", "Your buyers, products, languages and approval process. Riyadh is 2.5 hours behind India, so our working days overlap."],
      ["Written scope", "Pages in each language, features, dates and a quote."],
      ["Structure and design", "Arabic and English screens designed side by side."],
      ["Build and content", "Catalogue, certificates and profile loaded, and Arabic checked by your reviewer."],
      ["Launch", "Domain and accounts in your company's name, both languages submitted to Google."],
    ],
  },
  scope: {
    heading: "Saudi supplier websites: give buyers a usable catalogue",
    paras: [
      "For a supplier serving Saudi buyers, plan product groups, brand pages, certificates and a downloadable company profile before the design. A catalogue enquiry route is different from a store checkout: tell us which your company needs.",
      "Technical Trade Co. in Al Khobar is an existing Saudi project. Its website groups telecom, networking and industrial products by category and brand, with certifications, a profile download and contact paths for quotes.",
      "Use the enquiry form to specify your Saudi city, catalogue or company-site scope, current website and Arabic content readiness. We work remotely from Kozhikode and provide a written quote in SAR or USD; we have no Saudi office.",
    ],
    links: [
      ["Technical Trade Co.: Al Khobar supplier website case study", "/works/technical-trade-co"],
      ["Product catalogue website development", "/website-development/catalogue-website-development"],
      ["Explore business website development", "/website-development"],
      ["Request a Saudi website quote", "#quote"],
    ],
  },
  form: {
    label: "Quote in SAR or USD",
    heading: "Tell us about your company",
    text: "What you supply, who buys it, and whether your Arabic content is ready. We reply with questions, then a written quote.",
    aside: "Team in Kozhikode, Kerala. No office in Saudi Arabia.",
    props: {
      idPrefix: "ksa",
      subject: "website for Saudi Arabia",
      leadType: "website_saudi",
      location: "website_saudi_form",
      question: "What do you need?",
      messageHint: "Your company, the languages you need, and roughly how many products or pages.",
      types: [
        { id: "supplier", label: "Supplier / catalogue site" },
        { id: "company", label: "Company website" },
        { id: "store", label: "Online store" },
        { id: "portal", label: "Portal" },
        { id: "redesign", label: "Redesign / add Arabic" },
        { id: "unsure", label: "Not sure yet" },
      ],
      places: ["Riyadh", "Jeddah", "Dammam / Al Khobar", "Elsewhere in Saudi Arabia", "Outside Saudi Arabia"],
      country: "Saudi Arabia",
      phonePlaceholder: "+966 …",
    },
  },
  faqHeading: "Websites in Saudi Arabia: questions",
  faqs: [
    { q: "Have you built websites for Saudi companies?", a: "Yes. We designed and built the website for Technical Trade Co., a telecom, networking and industrial supplier in Al Khobar. It's live and linked on this page." },
    { q: "Are you a web development company in Riyadh or Jeddah?", a: "No, we have no office in either city. Our office is in Kozhikode, Kerala, India. We work with Saudi companies by video call and WhatsApp." },
    { q: "How much does website design cost in Saudi Arabia?", a: `We have no reliable published average for the Kingdom. As a guide to scale, we estimate a company website in the UAE market at ${WP_DUBAI_RANGE} and a business catalogue at ${CATALOGUE_PACKAGES[1].aed}. We send a written quote in SAR or USD after a short call.` },
    { q: "Does my website need to be in Arabic?", a: "If you sell to Saudi consumers, we'd strongly suggest it. For B2B, plan both languages. Ask a local adviser whether any language rules apply to your contracts, invoices and official documents." },
    { q: "Does Saudi e-commerce law apply to a store based abroad?", a: "It can. Article 2 of the E-Commerce Law covers sellers outside the Kingdom who offer products or services to consumers in it. A new Consumer Protection Law is due to replace it in 2027. Get legal advice for your own case." },
    { q: "Can you connect the website to ZATCA e-invoicing?", a: "The compliant invoices should come from your accounting or e-invoicing system. We connect the website so orders and VAT details reach that system correctly, provided it has an API or import option." },
  ],
  relatedSlugs: ["website-for-saudi-arabia-qatar-gcc", "arabic-english-bilingual-website-guide", "what-a-business-website-should-include", "best-web-development-company-uae", "web-development-company-dubai-contact", "who-owns-your-website-domain-hosting"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
