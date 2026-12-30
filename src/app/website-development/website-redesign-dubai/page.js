import Link from "next/link";
import LandingPage, { landingMetadata, LINK, LINK_DARK } from "@/components/site/LandingPage";
import { WP_PACKAGES, WP_DUBAI_RANGE, WOO_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/website-redesign-dubai
   Targets: best website redesign in dubai, website redesign dubai,
   website redesign company dubai (volumes not verified; Keyword Planner
   not set up, Dec 2026).
   Why a separate page: on 30 Dec 2026 the keyword was ranked by a general
   "web design company in the UAE" page (weamse.com) that mentions redesign
   four times. No dedicated Dubai redesign page was found, so this page
   answers the Dubai-specific questions: Arabic, WhatsApp, VAT prices, UAE
   privacy law, AED costs. The Kerala + UAE page (/website-redesign) stays
   the general page. Prices only from costs.js (market ranges). No Dubai
   office, no ranking guarantees. Not in menu or footer.
   ════════════════════════════════════════════════════════════════ */

const PAGE_URL = "https://ivoniz.com/website-development/website-redesign-dubai";
const W = "/website-development";

const page = {
  url: PAGE_URL,
  title: "Website Redesign in Dubai: Services & AED Costs | Ivoniz LLP",
  ogTitle: "Website Redesign Services for Dubai Businesses",
  description:
    "Website redesign in Dubai: a faster, mobile-first site in English and Arabic, built for WhatsApp enquiries, with redirects planned so you keep your Google rankings. Quotes in AED.",
  schemaName: "Website Redesign Services for Dubai Businesses",
  serviceType: "Website redesign",
  areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Country", name: "United Arab Emirates" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "Website Redesign", href: `${W}/website-redesign` },
    { label: "Dubai", href: `${W}/website-redesign-dubai` },
  ],
  label: "Website Redesign · Dubai and the UAE",
  h1: "Website Redesign",
  h1Outline: "for Dubai Businesses",
  intro: (
    <>
      Your website was fine a few years ago. Now it looks dated next to competitors, it&apos;s slow on phones, the Arabic
      pages are an afterthought, and enquiries come through WhatsApp anyway. We redesign websites for Dubai businesses
      in English and Arabic, without losing the Google visibility you already have. Our team works from Kozhikode,
      Kerala; we have no office in Dubai and run projects on WhatsApp and video calls in Gulf time.
    </>
  ),
  cta: "Get a Free Redesign Review",
  waMessage: "Hi Ivoniz, I'd like to redesign my company website in Dubai. Current site: ",
  cards: {
    label: "What's Included",
    heading: "What a website redesign in Dubai covers",
    items: [
      { t: "Review of your current site", d: "Which pages bring visitors and enquiries, what's slow, what's broken, and what customers can't find on a phone." },
      { t: "New structure and design", d: "Pages and menus reorganised around what Dubai customers look for, designed mobile first, matching your brand today.", href: "/ui-ux-design" },
      { t: "Arabic done properly", d: "Right-to-left pages designed for Arabic, not mirrored English, with a language switch that keeps the visitor's place.", href: `${W}/arabic-website-development` },
      { t: "Content refresh", d: "Services, photos, team and licence details brought up to date, and text rewritten to be clearer and more specific." },
      { t: "SEO kept safe", d: "Every old URL mapped and redirected, English and Arabic versions linked for Google, Search Console checked after launch." },
      { t: "Enquiries you can measure", d: "WhatsApp, call and form tracking set up, so you can see whether the new site brings more enquiries than the old one." },
    ],
  },
  notes: {
    label: "Built for Dubai",
    heading: "What a Dubai website redesign should fix",
    items: [
      ["WhatsApp as the main contact", "Most Dubai customers message before they call. A WhatsApp button on every page, with a pre-filled message, usually brings more enquiries than a form alone."],
      ["Arabic that reads naturally", "If the old site has machine-translated or half-finished Arabic pages, the redesign is the time to fix the layout and have the text checked by a native speaker."],
      ["Prices shown with VAT", "If you're VAT-registered and show prices to consumers, the FTA expects VAT-inclusive prices. A store redesign should make prices, checkout and invoices match."],
      ["A privacy policy that matches your forms", "Contact forms collect personal data under UAE law. The redesign should update the privacy policy, cookie notice and form consent."],
      ["Fast on mobile data", "Modern image formats, fewer scripts and hosting close to the Gulf, so pages load quickly for visitors in the UAE."],
      ["Details that match your licence", "Trade name, address and phone the same on the website, Google Business Profile and social pages."],
    ],
    footer: (
      <>
        The rules behind these: <Link href="/blog/website-development-uae-rules" className={LINK_DARK}>website development in the UAE: domains, VAT, data and Arabic</Link>.
      </>
    ),
  },
  proof: {
    label: "Our Work in the Gulf",
    heading: "Gulf websites we've designed and built",
    intro: "Live sites for businesses in the UAE, Qatar and Saudi Arabia. Open them on your phone and judge them yourself.",
    slugs: ["elnyca-solutions", "capitalcore", "docview-business-services", "sky-pure-water", "gaming-qatar", "technical-trade-co"],
  },
  costs: {
    label: "Cost",
    heading: "What a website redesign costs in Dubai",
    intro: "Typical UAE market ranges as a guide, not quotes. A redesign usually costs about the same as a new site of the same size, sometimes less if content and photos can be reused.",
    cols: ["Redesign", "Typical range (AED)", "Usually takes"],
    rows: [
      [`${WP_PACKAGES[0].label} (${WP_PACKAGES[0].note})`, WP_DUBAI_RANGE, WP_PACKAGES[0].time],
      [`${WP_PACKAGES[1].label} (${WP_PACKAGES[1].note})`, "Quote in AED", WP_PACKAGES[1].time],
      [`${WP_PACKAGES[2].label}`, "Quote in AED", WP_PACKAGES[2].time],
      [`Online store, ${WOO_PACKAGES[0].label.toLowerCase()}`, WOO_PACKAGES[0].aed, "Depends on products"],
    ],
    footer: (
      <>
        How Dubai website prices are built up: <Link href="/blog/website-development-cost-dubai-uae" className={LINK}>website development cost in Dubai</Link>.
      </>
    ),
  },
  process: {
    heading: "How a Dubai redesign runs without losing rankings",
    aside: (
      <>
        The technical checklist we follow: <Link href="/blog/website-redesign-without-losing-rankings" className={LINK}>website redesign without losing rankings</Link>.
      </>
    ),
    steps: [
      ["Audit", "Current English and Arabic pages, traffic, rankings, enquiries and problems recorded."],
      ["Plan and URL map", "New structure agreed; every old URL, in both languages, mapped to its new page."],
      ["Design and content", "Mobile and desktop designs approved; content and Arabic text updated and checked."],
      ["Build on a test link", "The new site built and reviewed on a private link before anything changes on your live domain."],
      ["Launch and monitor", "Redirects live, Google Search Console and enquiries watched for the following weeks."],
    ],
  },
  form: {
    heading: "Send us your current website",
    text: "Share the address and what you don't like about it. We reply with a short review, what we'd change, and a written quote in AED.",
    aside: "Our team is in Kozhikode, Kerala. No office in Dubai; calls and WhatsApp in Gulf time.",
    props: {
      idPrefix: "redesign-dubai",
      subject: "website redesign in Dubai",
      leadType: "website_redesign_dubai",
      location: "website_redesign_dubai_form",
      question: "What's the main problem?",
      messageHint: "Your current website address and what you'd like to change.",
      types: [
        { id: "outdated", label: "Looks outdated" },
        { id: "slow", label: "Slow / bad on mobile" },
        { id: "leads", label: "No enquiries" },
        { id: "arabic", label: "Needs Arabic" },
        { id: "other", label: "Something else" },
      ],
      places: ["Dubai", "Abu Dhabi", "Sharjah", "Other UAE", "Other GCC"],
    },
  },
  faqHeading: "Website redesign in Dubai: questions",
  faqs: [
    { q: "What is the best website redesign company in Dubai?", a: "The best one for you has redesigned sites like yours without losing their Google traffic, handles Arabic properly, and puts the domain, hosting and logins in your name. Ask every company how they will redirect your old pages; a vague answer is a warning sign." },
    { q: "How much does a website redesign cost in Dubai?", a: `As a typical UAE market range, redesigning a small business website costs about ${WP_DUBAI_RANGE}. Larger corporate sites and stores cost more. We send a written quote in AED after reviewing your current site.` },
    { q: "How long does a website redesign take?", a: `A small business site usually takes ${WP_PACKAGES[0].time}, a corporate site ${WP_PACKAGES[1].time}, and a site with a custom design, Arabic or advanced features ${WP_PACKAGES[2].time}. Content, Arabic text and approvals usually decide the timeline.` },
    { q: "Will a redesign hurt my Google rankings?", a: "It can if URLs change without redirects or content that ranks is removed. We map every old URL, keep the content that brings visitors, and monitor Search Console after launch. No one can guarantee rankings, but these steps avoid the common losses." },
    { q: "Can you add Arabic during the redesign?", a: "Yes, and it's the best time to do it. We design right-to-left Arabic pages, link them to the English versions for Google, and recommend having the Arabic text checked by a native speaker." },
    { q: "Can you redesign a website another company built?", a: "Yes. Most redesigns are of sites built elsewhere. We need access to the domain, and ideally the hosting and current admin." },
    { q: "Do you have an office in Dubai?", a: "No. Our team is in Kozhikode, Kerala, India, 1 hour 30 minutes ahead of the UAE. We work with Dubai businesses on WhatsApp and video calls in Gulf working hours." },
    { q: "Who owns the website after the redesign?", a: "Your company does: the domain, hosting, admin logins and content stay in your name." },
  ],
  relatedSlugs: ["website-redesign-without-losing-rankings", "signs-you-need-a-new-website", "best-website-development-company-dubai", "website-development-uae-rules", "arabic-english-bilingual-website-guide", "website-design-dubai-process"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
