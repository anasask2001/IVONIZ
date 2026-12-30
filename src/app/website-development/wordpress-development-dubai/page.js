import Link from "next/link";
import LandingPage, { landingMetadata, LINK, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import { WP_PACKAGES, WP_DUBAI_RANGE, WOO_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /website-development/wordpress-development-dubai
   Targets: wordpress development dubai, wordpress development company in
   dubai (140/mo, high CPC per the Nov 2026 brief), wordpress website design
   dubai, woocommerce development dubai (Search Console position ~7.8, Dec 2026).
   Why a separate page: on 30 Dec 2026 the #1 result (autuskey.com, a team in
   India) was a dedicated Dubai WordPress page of ~3,400 words. Our general
   WordPress page (India & Dubai) covered Dubai in one section only.
   Honesty: our live client sites are on Next.js and Shopify, not WordPress, so
   the proof section says so; no WordPress portfolio is claimed. No Dubai office.
   Prices only from costs.js (market ranges). Not in menu or footer.
   ════════════════════════════════════════════════════════════════ */

const PAGE_URL = "https://ivoniz.com/website-development/wordpress-development-dubai";
const W = "/website-development";
const E = `${W}/ecommerce-website-development`;

const page = {
  url: PAGE_URL,
  title: "WordPress Development Services & Company for Dubai | Ivoniz LLP",
  ogTitle: "WordPress Development Company for Dubai Businesses",
  description:
    "WordPress development services for Dubai businesses: bilingual English and Arabic sites, WooCommerce stores with AED and VAT, fixes, speed, security and maintenance. Costs in AED.",
  schemaName: "WordPress Development Services for Dubai Businesses",
  serviceType: "WordPress website development",
  areaServed: [{ "@type": "City", name: "Dubai" }, { "@type": "Country", name: "United Arab Emirates" }],
  crumbs: [
    { label: "Website Development", href: W },
    { label: "WordPress", href: `${W}/wordpress-website-development` },
    { label: "Dubai", href: `${W}/wordpress-development-dubai` },
  ],
  label: "WordPress · WooCommerce · Dubai and the UAE",
  h1: "WordPress Development Company",
  h1Outline: "for Dubai Businesses",
  intro: (
    <>
      WordPress is a good choice when your own team needs to edit pages, add services and publish news without calling a
      developer. We build WordPress websites and WooCommerce stores for Dubai businesses, in English and Arabic, set up
      in your company&apos;s name. Our team works from Kozhikode, Kerala; we have no office in Dubai and run projects on
      WhatsApp and video calls in Gulf time.
    </>
  ),
  cta: "Get a WordPress Quote in AED",
  waMessage: "Hi Ivoniz, I need a WordPress website for my business in Dubai. Can we talk?",
  cards: {
    label: "What We Build",
    heading: "WordPress development services in Dubai",
    intro: "Each one is set up so your team can update it. If you're not sure WordPress is right, we'll say so.",
    items: [
      { t: "Business websites", d: "Service pages, team, locations and enquiry forms, with WhatsApp and call buttons, on a theme your staff can edit.", href: `${W}/website-development-company-dubai` },
      { t: "English and Arabic sites", d: "Right-to-left Arabic pages with a proper multilingual plugin, Arabic fonts and a language switch that keeps the visitor's place.", href: `${W}/arabic-website-development` },
      { t: "WooCommerce stores", d: "Prices in AED, 5% VAT set up in the tax settings, delivery zones by emirate, and a UAE payment gateway.", href: `${E}/woocommerce-website-development` },
      { t: "Custom themes", d: "A theme built for your site rather than a heavy page builder, when speed and a unique design matter.", href: `${W}/custom-website-vs-wordpress` },
      { t: "Fixing slow or broken sites", d: "Page-builder bloat, abandoned plugins, broken Arabic layouts and hacked sites, cleaned up or rebuilt.", href: `${W}/website-redesign-dubai` },
      { t: "Maintenance", d: "WordPress, theme and plugin updates, backups, security checks and small content changes.", href: `${W}/website-maintenance-services` },
    ],
  },
  notes: {
    label: "Built for Dubai",
    heading: "What a Dubai WordPress site has to get right",
    items: [
      ["Arabic that isn't an afterthought", "Choose the multilingual plugin before the build, design each page in both languages, and have the Arabic text written or checked by a native speaker."],
      ["WhatsApp on every page", "A WhatsApp button with a pre-filled message, kept visible on mobile, because most Dubai customers message before they call."],
      ["VAT-inclusive prices", "If you're VAT-registered and sell to consumers, WooCommerce should show prices with 5% VAT, and invoices should match."],
      ["Speed on mobile data", "A light theme, compressed images, caching and hosting with a data centre or CDN close to the Gulf."],
      ["Security and updates", "WordPress is a common target. Updates, backups, strong logins and fewer plugins keep the risk down."],
      ["Accounts in your name", "Domain, hosting and the WordPress admin registered to your company, so you're never locked in to a developer."],
    ],
    footer: (
      <>
        The UAE rules behind some of these: <Link href="/blog/website-development-uae-rules" className={LINK_DARK}>website development in the UAE: domains, VAT, data and Arabic</Link>.
      </>
    ),
  },
  proof: {
    label: "Our Work in the Gulf",
    heading: "Gulf websites we've built",
    intro: "These live sites run on Next.js and Shopify, not WordPress: we chose the platform for each client. We use WordPress when your team needs to edit the site themselves.",
    slugs: ["elnyca-solutions", "sky-pure-water", "technical-trade-co", "gaming-qatar"],
  },
  extra: (
    <>
      <MarketTable
        label="Who It's For"
        heading="Who uses WordPress development services in Dubai"
        intro="WordPress suits businesses that publish and update often. These are the Dubai sectors where it works best, and what each site needs."
        cols={["Business", "What the WordPress site does"]}
        rows={[
          ["Real estate brokerages", "Listings and project pages the team can add themselves, in English and Arabic, with WhatsApp on every listing"],
          ["Clinics and healthcare", "Doctor and department pages, opening times, appointment requests and licence details"],
          ["Consultants and professional services", "Service pages, case studies and articles that build trust and bring search traffic"],
          ["Restaurants and hospitality", "Menus, events, photo galleries and links to booking or delivery platforms"],
          ["Schools, training and institutes", "Courses, schedules, admission enquiries and news the staff can update"],
          ["Retail and online shops", "A WooCommerce store with AED prices, VAT, delivery by emirate and a UAE payment gateway"],
        ]}
      />
      <MarketTable
        label="Fixes"
        heading="WordPress problems we fix for Dubai businesses"
        intro="Many Dubai businesses already have a WordPress site that has stopped working for them. Most problems have a common cause."
        cols={["Problem", "Usual cause", "What we do"]}
        rows={[
          ["Slow pages on mobile", "Heavy page builder, large images, cheap shared hosting", "Lighter theme or templates, compressed images, caching, better hosting"],
          ["Arabic pages look broken", "Theme never tested in right-to-left", "Fix the right-to-left styles, or move to a theme that supports Arabic properly"],
          ["Site hacked or sending spam", "Outdated WordPress, themes or plugins", "Clean the site, update everything, harden logins, set up backups"],
          ["Staff can't edit anything", "Content built as custom code or complex layouts", "Rebuild key pages as editable blocks and show your team how to use them"],
          ["Locked out of your own site", "Developer registered the hosting or admin in their name", "Move domain, hosting and admin into your company's accounts"],
          ["WooCommerce checkout errors", "Plugin conflicts or gateway settings", "Test the full order flow, fix conflicts, confirm settings with the gateway"],
        ]}
        footer={<>Need a full rebuild rather than fixes? See <Link href={`${W}/website-redesign-dubai`} className={LINK_DARK}>website redesign in Dubai</Link>.</>}
      />
      <MarketTable
        label="Before the Build"
        heading="Decide these before your WordPress project starts"
        intro="Most delays on Dubai WordPress projects come from decisions made halfway through. Settle these first."
        cols={["Decision", "Why it matters", "Usual answer"]}
        rows={[
          ["Ready-made or custom theme?", "Heavy multipurpose themes are quick to start but slow to load and hard to change", "A lightweight theme for small sites; a custom theme when speed or design matters"],
          ["Page builder or block editor?", "Page builders are easy to edit but add weight to every page", "The block editor where possible; a builder only if your team needs one"],
          ["Which multilingual plugin?", "Switching plugins after launch means redoing every Arabic page", "Chosen at the start, with Arabic URLs linked to their English versions"],
          ["Who writes the Arabic?", "Machine-translated Arabic hurts trust with Arabic-speaking customers", "Your team or a native-speaking translator; we lay it out"],
          ["Which payment gateway?", "Gateways differ in fees, supported cards and onboarding time", "Confirmed with your bank before the store is built"],
          ["Whose hosting?", "Hosting in a developer's account makes you dependent on them", "Your company's own hosting account"],
        ]}
      />
      <MarketTable
        label="Choosing a Developer"
        heading="Dubai agency, remote team or freelancer?"
        intro="All three can build a good WordPress site. They differ in price, access and who's around after launch."
        cols={["Question", "Dubai agency", "Remote team (us)", "Freelancer"]}
        rows={[
          ["Meet in person?", "Usually yes", "No; video calls and WhatsApp in Gulf time", "Sometimes"],
          ["Typical cost", "Higher", "Lower than a Dubai agency", "Lowest"],
          ["Who does the work?", "Ask if it's in-house", "Our team in Kozhikode", "One person"],
          ["Support after launch", "Usually a retainer", "Maintenance plans available", "Depends on availability"],
          ["Who owns the accounts?", "Get it in writing", "Your company", "Get it in writing"],
        ]}
        footer={<>More on choosing: <Link href="/blog/best-website-development-company-dubai" className={LINK_DARK}>best website development company in Dubai for your project</Link>.</>}
      />
    </>
  ),
  costs: {
    label: "Cost",
    heading: "How much does a WordPress website cost in Dubai?",
    intro: "Typical UAE market ranges as a guide, not quotes. Arabic, the number of pages and custom features move the price most.",
    cols: ["WordPress project", "Typical range (AED)", "Usually takes"],
    rows: [
      [`${WP_PACKAGES[0].label} (${WP_PACKAGES[0].note})`, WP_DUBAI_RANGE, WP_PACKAGES[0].time],
      [`${WP_PACKAGES[1].label} (${WP_PACKAGES[1].note})`, "Quote in AED", WP_PACKAGES[1].time],
      [WP_PACKAGES[2].label, "Quote in AED", WP_PACKAGES[2].time],
      [`WooCommerce, ${WOO_PACKAGES[0].label.toLowerCase()}`, WOO_PACKAGES[0].aed, "Depends on products"],
      [`WooCommerce, ${WOO_PACKAGES[1].label.toLowerCase()}`, WOO_PACKAGES[1].aed, "Depends on products"],
    ],
    footer: (
      <>
        Domain, hosting, premium plugins and payment gateway fees are separate. Full breakdown: <Link href="/blog/website-development-cost-dubai-uae" className={LINK}>website development cost in Dubai</Link>.
      </>
    ),
  },
  process: {
    heading: "How a Dubai WordPress project runs",
    steps: [
      ["Call and scope", "Your business, customers, languages and what the site must do, then a written scope and quote in AED."],
      ["Structure and design", "Sitemap agreed, then mobile and desktop designs in English and Arabic for you to approve."],
      ["Build", "Theme, pages, plugins and WooCommerce set up on a private test link."],
      ["Connect and test", "Forms, WhatsApp, payments, VAT and tracking tested on real phones."],
      ["Launch and train", "Live on your own hosting, Google set up, and your team shown how to edit pages."],
      ["Care", "Updates, backups and security checks, if you choose a maintenance plan."],
    ],
  },
  form: {
    heading: "Tell us about your WordPress project",
    text: "What your business does, the pages you need, whether you need Arabic or a store, and your current site if you have one. We reply with questions, then a written quote in AED.",
    aside: "Our team is in Kozhikode, Kerala. No office in Dubai; calls and WhatsApp in Gulf time.",
    props: {
      idPrefix: "wp-dubai",
      subject: "WordPress website in Dubai",
      leadType: "wordpress_dubai",
      location: "wordpress_dubai_form",
      question: "What do you need?",
      messageHint: "Your business, the pages you need, and whether you need Arabic or a store.",
      types: [
        { id: "website", label: "New WordPress website" },
        { id: "store", label: "WooCommerce store" },
        { id: "fix", label: "Fix or redesign my site" },
        { id: "maintenance", label: "Maintenance" },
        { id: "unsure", label: "Not sure yet" },
      ],
      places: ["Dubai", "Abu Dhabi", "Sharjah", "Other UAE", "Other GCC"],
    },
  },
  faqHeading: "WordPress development in Dubai: questions",
  faqs: [
    { q: "What WordPress development services do you offer in Dubai?", a: "New WordPress business websites, English and Arabic sites, WooCommerce stores, custom themes, fixes for slow, broken or hacked sites, and monthly maintenance. Everything is set up in your company's name." },
    { q: "How much does a WordPress website cost in Dubai?", a: `As a typical UAE market range, a WordPress business website costs about ${WP_DUBAI_RANGE}, and a starter WooCommerce store about ${WOO_PACKAGES[0].aed}. Larger sites, custom themes and Arabic cost more. We send a written quote in AED after a short call.` },
    { q: "How long does a WordPress website take?", a: `As a guide, a starter site takes ${WP_PACKAGES[0].time}, a corporate site ${WP_PACKAGES[1].time}, and a site with a custom theme, Arabic or advanced features ${WP_PACKAGES[2].time}. Content and approvals usually decide the timeline.` },
    { q: "Can WordPress handle an Arabic website?", a: "Yes. WordPress supports right-to-left languages, and a multilingual plugin links each Arabic page to its English version. The theme must be tested in right-to-left, and the Arabic text should be written or checked by a native speaker." },
    { q: "WordPress or Shopify for a Dubai online store?", a: "Shopify is quicker to run with less maintenance. WooCommerce on WordPress gives more control and no platform subscription, but needs updates. Payment gateway support for your business often decides it." },
    { q: "Do you maintain WordPress websites built by other companies?", a: "Yes. We'll review the site first, tell you what needs fixing, and then keep WordPress, the theme and plugins updated with regular backups." },
    { q: "Is WordPress secure enough for a business website?", a: "Yes, when it's kept updated, uses few well-maintained plugins, has strong logins and regular backups. Most hacked WordPress sites are ones nobody was maintaining." },
    { q: "Do you have an office in Dubai?", a: "No. Our team is in Kozhikode, Kerala, India, 1 hour 30 minutes ahead of the UAE. We work with Dubai businesses on WhatsApp and video calls in Gulf working hours." },
    { q: "Who owns the WordPress site?", a: "Your company does: the domain, hosting, WordPress admin and content are set up in your name." },
  ],
  relatedSlugs: ["best-ecommerce-platform-uae", "arabic-english-bilingual-website-guide", "payment-gateways-uae", "website-development-cost-dubai-uae", "who-owns-your-website-domain-hosting", "website-design-dubai-process"],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
