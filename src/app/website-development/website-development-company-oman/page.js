import LandingPage, { landingMetadata, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import { WP_DUBAI_RANGE, WOO_PACKAGES, CATALOGUE_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/website-development-company-oman
   Ubersuggest, Oman (locId 2512), 14 Dec 2026 — Semrush had no API units:
     website development company in oman  320  SD 10  CPC $3.72
     website design company in oman       260  SD 6   CPC $2.48
     web development company in oman      260  SD 9   CPC $1.74
     web design oman / website design oman 140 each  SD 11–12
     website development cost in oman     10   SD 29
     Arabic equivalents 10–20 → English-led market.
   Angle: low competition; new businesses that need a licence-ready site.
   Facts: e-commerce licence + Maroof Oman (MoCIIP, Min. Decision 499/2023),
   VAT 5% (Royal Decree 121/2020). No Oman client or office: said plainly.
   costs.js has no OMR prices → UAE ranges, labelled. Not in menu/footer.
   ════════════════════════════════════════════════════════════════ */

const W = "/website-development";
const PATH = `${W}/website-development-company-oman`;

const page = {
  url: `https://ivoniz.com${PATH}`,
  title: "Website Development Company for Oman | Ivoniz LLP",
  ogTitle: "Website Design and Development for Oman Businesses",
  description:
    "Website design and development for businesses in Muscat and across Oman: company sites, catalogues and online stores priced in OMR, in English and Arabic.",
  schemaName: "Website Design and Development for Oman Businesses",
  serviceType: "Website development",
  areaServed: [{ "@type": "City", name: "Muscat" }, { "@type": "Country", name: "Oman" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "Websites for Oman", href: PATH },
  ],
  label: "Company Sites · Online Stores · Muscat and Oman",
  h1: "Website Development",
  h1Outline: "for Businesses in Oman",
  intro: (
    <>
      If customers in Muscat, Sohar or Salalah find you on Instagram and then can&apos;t check who you are, a proper
      website closes that gap. Our web design and web development work for Oman covers company websites, catalogues and
      online stores, in English and Arabic. We&apos;re a team in Kozhikode, Kerala, with no office in Oman, so projects run by video call
      and WhatsApp in Oman time.
    </>
  ),
  cta: "Get a Fixed Quote",
  waMessage: "Hi Ivoniz, I need a website for my business in Oman. Can we talk?",
  cards: {
    label: "What We Build",
    heading: "Website design and development for Oman",
    intro: "Pick the one closest to how your customers buy. If you're between two, start with the smaller one.",
    items: [
      { t: "Company website", d: "For contractors, consultants, clinics and service firms: what you do, where you work, past projects, and a WhatsApp button on every page.", href: `${W}/wordpress-website-development` },
      { t: "Product catalogue", d: "For suppliers and showrooms that sell by quotation. Buyers browse, filter and send an enquiry; nobody has to manage a checkout.", href: `${W}/catalogue-website-development` },
      { t: "Online store", d: "Shopify or WooCommerce with prices in OMR, delivery charges by area, and a payment gateway your bank supports.", href: `${W}/ecommerce-website-development` },
      { t: "English and Arabic site", d: "A right-to-left Arabic version with its own pages, so Arabic-speaking customers aren't left with half a website.", href: `${W}/arabic-website-development` },
      { t: "Customer or dealer portal", d: "Logins for orders, price lists, documents or service requests, once email and spreadsheets stop coping.", href: `${W}/web-portal-development` },
      { t: "Redesign", d: "Your current site rebuilt to work on phones, with old page addresses redirected to protect your Google traffic.", href: `${W}/website-redesign` },
    ],
  },
  notes: {
    label: "Built for Oman",
    heading: "Details an Oman website has to get right",
    items: [
      ["Prices with three decimals", "The rial divides into 1,000 baisa, so a price can be OMR 4.500. Stores set up for two decimals can show or round that wrongly. We check it in the catalogue, the cart and the invoice."],
      ["Your e-commerce licence", "Oman licenses online selling under Ministerial Decision 499/2023, and that covers social media accounts as well as websites. You apply through the Oman Business Platform; we build the site with a place for your licence details."],
      ["Maroof Oman verification", "The ministry urges online sellers to verify their store on maroof.om so buyers can check it. We leave a clear spot for it in the footer and near the checkout."],
      ["5% VAT on invoices", "If you're VAT-registered, prices and invoices need to show it properly. Oman is also phasing in e-invoicing, called Fawtara, so ask your accountant when it will apply to you."],
      ["Payments your bank accepts", "Gateways differ in which businesses and cards they support. We ask you to confirm yours with the gateway and your bank before choosing the store platform, not after."],
      ["Delivery beyond Muscat", "Separate rates and realistic delivery times for Muscat and the other governorates, shown before checkout."],
    ],
    footer: (
      <>
        Official background:{" "}
        <a href="https://tejarah.gov.om/en/media/news/eydzeu8eghhcvq8pdt3v0p22" target="_blank" rel="noopener noreferrer" className={LINK_DARK}>Ministry of Commerce on e-commerce licences</a>.
        Rules change, so confirm your own obligations with the ministry or an adviser.
      </>
    ),
  },
  proof: {
    label: "Our Work in the Gulf",
    heading: "Gulf websites you can open now",
    intro: "We don't have an Oman client to show you yet. These are live sites we built for businesses in the UAE, Saudi Arabia and Qatar: a trading company, an industrial supplier and an online store.",
    slugs: ["elnyca-solutions", "technical-trade-co", "gaming-qatar"],
  },
  extra: (
    <MarketTable
      label="Choosing a Company"
      heading="How to compare website development companies in Oman"
      intro="You'll probably speak to a Muscat agency and one or two remote teams. These questions separate them quickly."
      cols={["Ask", "A Muscat agency", "Us"]}
      rows={[
        ["Can we meet in person?", "Usually yes", "No. Video calls and WhatsApp in Oman time"],
        ["Can I see live Gulf sites?", "Ask for links, not screenshots", "Yes, the three above"],
        ["Who builds it?", "Ask whether it's in-house or outsourced", "Our team in Kozhikode"],
        ["Who owns the domain and logins?", "Get it in writing", "Your company"],
        ["Who writes the Arabic?", "Ask for the translator's name", "Your team or a native-speaking translator you choose; we don't write it ourselves"],
      ]}
      footer="If you want someone at your office every week, choose a local agency. If you care more about the build and a fixed written price, talk to us."
    />
  ),
  costs: {
    label: "Cost",
    heading: "What a website costs for an Oman business",
    intro: "We don't publish Oman averages because we have no reliable source for them. These are our own estimates of UAE market prices, not published figures or quotes, as a guide to scale. Your fixed quote can be in OMR or USD.",
    cols: ["Website", "UAE estimate", "Covers"],
    rows: [
      ["Company website", WP_DUBAI_RANGE, "Business pages, enquiry form, WhatsApp, basic SEO"],
      ["Product catalogue", CATALOGUE_PACKAGES[0].aed, CATALOGUE_PACKAGES[0].note],
      ["Starter online store", WOO_PACKAGES[0].aed, WOO_PACKAGES[0].note],
      ["Business online store", WOO_PACKAGES[1].aed, WOO_PACKAGES[1].note],
    ],
    footer: "Arabic, the number of products and payment setup move the price most. Domain, hosting and gateway fees are separate.",
  },
  process: {
    heading: "How an Oman project runs",
    steps: [
      ["A short call", "Your business, your customers and what the site must bring in. Oman is 1.5 hours behind India, so our working days overlap."],
      ["Written scope and fixed price", "Pages, languages, features, dates and yearly costs, before you pay anything."],
      ["Design you can comment on", "Phone and desktop screens on a private link."],
      ["Build and test", "OMR prices, forms, payments and Arabic pages checked on real phones."],
      ["Launch in your name", "Domain, hosting and admin belong to your company, with Google Search Console connected."],
    ],
  },
  form: {
    label: "Quote in OMR or USD",
    heading: "Tell us about your business in Oman",
    text: "What you sell, who buys it, and whether you need Arabic or online payment. We reply with questions, then a fixed written quote.",
    aside: "Team in Kozhikode, Kerala. No office in Oman.",
    props: {
      idPrefix: "om",
      subject: "website for Oman",
      leadType: "website_oman",
      location: "website_oman_form",
      question: "What do you need?",
      messageHint: "Your business, whether you sell online, and if you need Arabic.",
      types: [
        { id: "company", label: "Company website" },
        { id: "catalogue", label: "Product catalogue" },
        { id: "store", label: "Online store" },
        { id: "redesign", label: "Redesign" },
        { id: "unsure", label: "Not sure yet" },
      ],
      places: ["Muscat", "Sohar", "Salalah", "Elsewhere in Oman", "Outside Oman"],
      country: "Oman",
      phonePlaceholder: "+968 …",
    },
  },
  faqHeading: "Websites in Oman: questions",
  faqs: [
    { q: "How much does website development cost in Oman?", a: `We have no reliable published average for Oman. As a guide to scale, we estimate a company website in the UAE market at ${WP_DUBAI_RANGE} and a starter online store at ${WOO_PACKAGES[0].aed}. We send a fixed quote in OMR or USD after a short call.` },
    { q: "Are you a website development company in Oman?", a: "No, we work for Oman businesses from India. Our office is in Kozhikode, Kerala, we have none in Muscat, and projects run by video call and WhatsApp." },
    { q: "Have you built websites for Omani companies?", a: "Not yet. Our live Gulf work is for businesses in the UAE, Saudi Arabia and Qatar, and it's linked on this page." },
    { q: "Do I need a licence to sell online in Oman?", a: "Yes, according to the Ministry of Commerce, Industry and Investment Promotion: online sellers need an e-commerce licence, and the rules cover social media accounts as well as websites. Applications go through the Oman Business Platform. Check the current requirements with the ministry." },
    { q: "Should my Oman website be in Arabic or English?", a: "It depends on who buys. English is often enough for B2B and expatriate customers. If you sell to the general public, plan for both, with Arabic text written by a native speaker." },
    { q: "Shopify or WooCommerce for an Oman store?", a: "Shopify is easier to run day to day. WooCommerce gives more control and has no platform subscription, but needs maintenance. Payment support for your business often decides it, so check that first." },
  ],
  relatedSlugs: ["website-for-saudi-arabia-qatar-gcc", "do-you-need-a-website-if-you-have-instagram", "arabic-english-bilingual-website-guide"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
