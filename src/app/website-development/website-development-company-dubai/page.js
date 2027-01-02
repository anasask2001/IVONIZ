import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "@/components/Footer";
import RelatedReading from "@/components/blog/RelatedReading";
import Breadcrumbs from "@/components/Breadcrumbs";
import { WEBSITE_ID, ORG_ID } from "@/lib/schema";
import { CLIENTS, domainOf } from "@/lib/clients";
import { PillLink, StickyMobileCTA } from "@/components/comparison/Interactive";
import { PAD, OPEN_SANS, GLASS, waLink, Label, Heading, HeroTitle, Grid, FaqList } from "@/components/site/SiteUI";
import LanguageLink from "@/components/ar/LanguageLink";
import ScopeSection, { HeroLinks } from "@/components/site/ScopeSection";
import { hreflangFor } from "@/lib/arabic";
import ProjectQuoteForm from "@/components/site/ProjectQuoteForm";
import { WP_DUBAI_RANGE, CATALOGUE_PACKAGES, STORE_TYPES, PORTAL_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   L1 — /website-development/website-development-company-dubai
   Owns: "website design in dubai" (Ubersuggest UAE: 880/mo, SD 58, $11.56 CPC,
   Dec 2026). Title and H1 target "web design company in Dubai" since 2 Jan 2027),
   "website development company in dubai" (Ubersuggest UAE: 2,900/mo,
   SD 42, $11.91 CPC), "web design company dubai" (1,900/mo, SD 22, $15.41),
   "best web design company dubai" (720) and "best website development
   company in dubai" (480) — Nov 2026. "Best" is NOT claimed in copy.
   Honest positioning: team in Kozhikode, NO UAE office (hero, FAQ; schema has
   no UAE address). Proof = real GCC sites from lib/clients.js.
   The /website-development hub keeps Kerala/India intent and links here.
   Location page: NOT linked from the menu or footer (user rule).
   ════════════════════════════════════════════════════════════════ */

const PAGE_URL = "https://ivoniz.com/website-development/website-development-company-dubai";
const TITLE = "Web Design Company in Dubai | Website Design and Development | Ivoniz";
const OG_TITLE = TITLE;
const DESCRIPTION =
  "Web design company in Dubai for UAE businesses: websites, online stores and web apps in English and Arabic, delivered remotely from Kerala. Request an AED quote.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL, ...hreflangFor(PAGE_URL) },
  openGraph: { siteName: "Ivoniz LLP", title: OG_TITLE, description: DESCRIPTION, url: PAGE_URL, type: "website", images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Web design company in Dubai: website design and development by Ivoniz" }] },
  twitter: { card: "summary_large_image", title: OG_TITLE, description: DESCRIPTION, images: ["/ivoniz-og-image.webp"] },
  robots: { index: true, follow: true },
};

const LINK = "text-white underline underline-offset-4 decoration-white/30 hover:decoration-white";
const W = "/website-development";
const E = `${W}/ecommerce-website-development`;
const GCC = CLIENTS.filter((c) => c.region === "gcc");
const low = (r) => r.split("–")[0].trim();

const BUILD = [
  { t: "Business websites", d: "Services, about, team, locations and enquiry pages, with WhatsApp and call buttons that track every lead.", from: WP_DUBAI_RANGE, href: `${W}/wordpress-development-dubai` },
  { t: "Online stores", d: "AED pricing, card and wallet payments, delivery zones and VAT on invoices, on Shopify, WooCommerce or a custom build.", from: `from ${low(STORE_TYPES[0].aed)}`, href: `${E}/ecommerce-website-development-dubai` },
  { t: "Product catalogues", d: "For suppliers and showrooms: buyers browse, filter and send an enquiry, with no checkout to manage.", from: `from ${low(CATALOGUE_PACKAGES[0].aed)}`, href: `${W}/catalogue-website-development` },
  { t: "Portals and web apps", d: "Logins for customers, dealers or staff, with dashboards, approvals and integrations, often built in phases.", from: `from ${low(PORTAL_PACKAGES[0].aed)}`, href: `${W}/web-portal-development` },
  { t: "Website redesign", d: "A faster, mobile-first rebuild of your current site, Arabic fixed properly, with every old URL redirected so you keep your Google visibility.", from: WP_DUBAI_RANGE, href: `${W}/website-redesign-dubai` },
];

const DESIGN = [
  ["Page structure first", "Before any colours, we agree what each page has to do: the services people look for, the questions they ask, and where WhatsApp, call and enquiry buttons go."],
  ["Design for your brand", "Your logo, colours and photos, laid out around your content. You review the key pages and ask for changes before we build the rest."],
  ["Phone screens first", "Menus, text size and buttons are designed for a phone, then widened for tablets and desktops."],
  ["Arabic layouts", "On a bilingual site, the Arabic pages are mirrored right to left and checked as their own design, not only translated."],
  ["Ready for Google", "Clear headings, one topic per page, compressed images and a title and description for every page, so search engines can read the design too."],
  ["Easy to update", "Your team gets logins and can change text and photos on a WordPress site without calling a developer."],
];

const UAE_NOTES = [
  ["English and Arabic, done properly", "An Arabic version needs a right-to-left layout, Arabic fonts, language tags so Google shows the right version, and text written or checked by a native speaker. We build and test the technical side; the Arabic copy comes from your team or a translator you trust."],
  ["WhatsApp first", "Many UAE customers would rather message than fill in a form. We put WhatsApp and click-to-call where people decide, and set up tracking in Google Analytics, so you can see which pages bring enquiries."],
  ["Payments and VAT", "Stores and booking sites connect a gateway that works for UAE businesses, show prices in AED, and add 5% VAT to invoices. We check which options are available for your company before choosing a platform."],
  ["Responsive web design, fast on every phone", "Most visitors arrive on a phone. As a responsive web design company for Dubai businesses, we build light pages that adapt to every screen, compress images and test on real mobile connections, because a slow site loses enquiries before it loads."],
];

const PROCESS = [
  ["Call in Gulf time", "Your services, customers, languages and the enquiries that matter most. India is 1.5 hours ahead of the UAE, so our working days overlap."],
  ["Written scope and AED quote", "Every page, language, feature, timeline and post-launch cost in writing, before you pay anything."],
  ["Design and build on a private link", "You review the design, then the working site, on a private link, and comment directly."],
  ["Launch in your name", "Domain, hosting and admin logins in your company's name, with redirects from your old site and Google set up."],
];

const CHOOSE = [
  ["Can I see live sites you built?", "Links to launched sites that load fast on your phone", "Only mock-ups or design gallery shots"],
  ["Who will actually build my site?", "The team you're speaking to, named", "Vague answers, or work passed to freelancers"],
  ["What technology will you use, and why?", "A choice explained against your needs", "The same theme or page builder for every client"],
  ["Who owns the code and accounts?", "You, in writing, with logins at launch", "The agency keeps the domain, hosting or admin access"],
  ["What's included in the price?", "An itemised quote, VAT stated", "One lump sum, with 'extras' later"],
  ["What happens after launch?", "Defined support and a maintenance option", "\"Just call us if something breaks\""],
];

const FAQS = [
  { q: "What does a web development agency do?", a: "A web development agency plans, designs, builds and maintains websites and web applications. A full-service agency covers UI/UX design, front-end and back-end development, ecommerce, integrations, SEO setup at launch and ongoing support, so you deal with one team rather than several." },
  { q: "Do you have an office in Dubai?", a: "No. Our team is in Kozhikode, Kerala, India. We work with UAE businesses remotely: video calls and WhatsApp in Gulf time, and a private link where you review the site as it's built." },
  { q: "What should I ask a web design company in Dubai before signing?", a: "Ask for live sites you can open, who will actually do the work, what the quote includes and leaves out, who owns the domain, code and logins, who writes and checks the Arabic, and what support costs after launch. Get the answers in writing. We're happy to answer all of them." },
  { q: "How much does website design in Dubai cost?", a: `It depends on the type. As a guide, a bilingual English and Arabic business website on WordPress typically costs ${WP_DUBAI_RANGE}, and an online store starts around ${low(STORE_TYPES[0].aed)}. These are typical market ranges; we send a written quote in AED once we know your pages and features.` },
  { q: "Have you built websites for UAE businesses?", a: "Yes. This page lists the websites we've built for businesses in the UAE, Saudi Arabia and Qatar, with links to each live site so you can judge the work yourself." },
  { q: "Can you build an Arabic website?", a: "Yes, we build English and Arabic websites with right-to-left layouts, Arabic fonts and the language tags Google uses. The Arabic text itself should be written or checked by a native speaker, either your team or a translator you choose." },
  { q: "How long does a website take?", a: "A business website usually takes a few weeks from approved content; a bilingual site or an online store takes longer. We give you a timeline in the written scope, and the biggest factor is how quickly content and approvals come in." },
  { q: "Are you the best web development company in Dubai?", a: "We won't claim that; 'best' depends on what you need, and we don't have a Dubai office. Most 'top 10 web design companies in Dubai' lists are written by agencies that appear on them, so they're a starting point at best. Judge us the way you'd judge any agency: live work, who builds it, the technology, ownership, an itemised AED quote and support after launch." },
  { q: "Is SEO included in your web design?", a: "The SEO basics are built into every site: page titles and descriptions, fast mobile pages, clean URLs, a sitemap, Search Console setup and redirects from your old site. Ongoing SEO to rank for competitive Dubai searches is a separate monthly service." },
  { q: "Do you build real estate websites in Dubai?", a: "Yes: brokerage sites with listing search, off-plan project microsites and commercial property sites. See our real estate website development page for details." },
  { q: "Who owns the website when it's finished?", a: "You do. The domain, hosting, admin logins and code are in your company's name, and we hand everything over at launch." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${PAGE_URL}#service`,
      name: "Web Design and Website Development for Dubai and UAE Businesses",
      serviceType: "Website development",
      provider: { "@id": ORG_ID },
      areaServed: [
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United Arab Emirates" },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${PAGE_URL}#webpage`,
      url: PAGE_URL,
      name: OG_TITLE,
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${PAGE_URL}#service` },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": `${PAGE_URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${PAGE_URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ivoniz.com/" },
        { "@type": "ListItem", position: 2, name: "Website Development", item: "https://ivoniz.com/website-development" },
        { "@type": "ListItem", position: 3, name: "Website Design in Dubai", item: PAGE_URL },
      ],
    },
    { "@type": "FAQPage", "@id": `${PAGE_URL}#faq`, mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function WebsiteDubaiPage() {
  return (
    <main id="main-content" className="bg-black text-white overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className={`relative pt-28 sm:pt-40 pb-12 sm:pb-20 ${PAD} overflow-hidden`} style={{ background: "#060606" }}>
        <Grid />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="flex items-start justify-between gap-4">
            <Breadcrumbs dark items={[{ label: "Website Development", href: W }, { label: "Website Design in Dubai", href: `${W}/website-development-company-dubai` }]} />
            <LanguageLink url={PAGE_URL} />
          </div>
          <div className="mt-8"><Label>Dubai · UAE · Remote team in Kerala</Label></div>
          <HeroTitle outline="in Dubai">Web Design Company</HeroTitle>
          <div className="mt-10 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end">
            <p className="text-white/60 text-[16px] sm:text-[18px] leading-relaxed max-w-[720px]">
              Looking for a web design company in Dubai? We build websites, online stores and web apps for UAE
              businesses, in English and Arabic. Our team is in Kozhikode, Kerala, and we don&apos;t have an office in
              Dubai: projects run on video calls and WhatsApp in Gulf time, with a written quote in AED.
              <HeroLinks links={[
                ["Web design and development services and delivery process", "/website-development"],
              ]} />
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <PillLink href="#quote" solid label="Request a Dubai Website Quote in AED" location="hero" />
              <PillLink href={waLink("Hi Ivoniz, I need a website for my business in Dubai / UAE. Can we talk in Gulf time?")} external event="whatsapp_click" label="WhatsApp in Gulf Time" location="hero" icon={<FaWhatsapp aria-hidden="true" />} />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT WE BUILD ── */}
      <section className={`relative py-14 sm:py-24 ${PAD}`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[820px] mb-8 sm:mb-12">
            <Label>What We Build</Label>
            <Heading>Website development services in Dubai</Heading>
            <p className="mt-5 text-white/55 text-[16px] leading-relaxed">
              Prices are typical UAE market ranges, as a guide. Each links to the full detail.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 border-t border-l border-white/10">
            {BUILD.map((s) => (
              <Link key={s.t} href={s.href} className="group border-r border-b border-white/10 p-6 sm:p-8 flex flex-col hover:bg-white/[0.03] transition-colors">
                <h3 className="text-[20px] text-white leading-snug" style={{ fontFamily: OPEN_SANS, fontWeight: 400, letterSpacing: "-0.02em" }}>{s.t}</h3>
                <p className="mt-3 text-[14.5px] text-white/60 leading-relaxed flex-1">{s.d}</p>
                <p className="mt-5 text-[14px] text-white/85 tabular-nums">{s.from}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-white/70 group-hover:text-white">Details <FiArrowUpRight aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-[14.5px] text-white/55">
            How these prices are built up, and the yearly costs: <Link href="/blog/website-development-cost-dubai-uae" className={LINK}>website development cost in Dubai and the UAE</Link>.
          </p>
        </div>
      </section>

      {/* ── WEBSITE DESIGN ("website design in dubai") ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-white text-black`}>
        <div className="mx-auto max-w-[1100px]">
          <Label dark={false}>Website Design</Label>
          <Heading dark={false}>What our web design services in Dubai include</Heading>
          <p className="mt-5 text-[16px] text-black/60 leading-relaxed max-w-[760px]">
            Every website design in Dubai we take on covers these parts, whether it&apos;s a five-page company site or an online store.
          </p>
          <div className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8">
            {DESIGN.map(([t, d]) => (
              <div key={t} className="border-t border-black/10 pt-5">
                <h3 className="text-[19px] text-black" style={{ fontFamily: OPEN_SANS, fontWeight: 400 }}>{t}</h3>
                <p className="mt-2 text-[15px] text-black/60 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15.5px] text-black/60 leading-relaxed max-w-[760px]">
            Each stage, with typical timelines and what you provide:{" "}
            <Link href="/blog/website-design-dubai-process" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">the website design process</Link>.
          </p>
        </div>
      </section>

      {/* ── UAE SPECIFICS ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-[#f8f8f8] text-black`}>
        <div className="mx-auto max-w-[1100px]">
          <Label dark={false}>Built for the UAE</Label>
          <Heading dark={false}>What a UAE business website needs</Heading>
          <div className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8">
            {UAE_NOTES.map(([t, d]) => (
              <div key={t} className="border-t border-black/10 pt-5">
                <h3 className="text-[19px] text-black" style={{ fontFamily: OPEN_SANS, fontWeight: 400 }}>{t}</h3>
                <p className="mt-2 text-[15px] text-black/60 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15.5px] text-black/60 leading-relaxed max-w-[760px]">
            In Sharjah, Ajman or another emirate? See{" "}
            <Link href="/website-development/web-development-company-uae" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">web development for UAE businesses</Link>.{" "}
            Based in Abu Dhabi? See{" "}
            <Link href="/website-development/web-development-company-abu-dhabi" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">web development for Abu Dhabi businesses</Link>.{" "}
            Need English and Arabic? See{" "}
            <Link href="/website-development/arabic-website-development" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">Arabic &amp; bilingual website development</Link>.{" "}
            Want people to find it on Google too? See{" "}
            <Link href="/digital-marketing/seo-services/seo-services-dubai" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">SEO services for Dubai businesses</Link>{" "}
            or <Link href="/digital-marketing/digital-marketing-agency-dubai" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">digital marketing for Dubai SMEs</Link>.{" "}
            A brokerage or developer? See{" "}
            <Link href="/website-development/real-estate-website-development" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">real estate website development</Link>.
          </p>
        </div>
      </section>

      {/* ── GCC WORK ── */}
      <section className={`py-14 sm:py-24 ${PAD} bg-white text-black`}>
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[820px] mb-8 sm:mb-12">
            <Label dark={false}>Our Work in the Gulf</Label>
            <Heading dark={false}>Gulf websites we&apos;ve built</Heading>
            <p className="mt-5 text-[16px] text-black/60 leading-relaxed">
              Live sites for businesses in the UAE, Saudi Arabia and Qatar. Open them and judge the work yourself.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {GCC.map((c) => (
              <a key={c.slug} href={c.url} target="_blank" rel="noopener noreferrer" className="group block">
                <span className="sr-only">Opens in a new tab: </span>
                <div className="relative aspect-[2/1] rounded-xl overflow-hidden bg-white border border-black/8">
                  <Image src={c.image} alt={`${c.title} website designed and built by Ivoniz`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
                </div>
                <h3 className="mt-4 text-[18px] font-semibold leading-snug">{c.title}</h3>
                <p className="mt-0.5 text-[13.5px] text-black/55">{c.location} · {domainOf(c.url)}</p>
                <p className="mt-2 text-[14px] text-black/60 leading-relaxed">{c.about}</p>
              </a>
            ))}
          </div>
          <p className="mt-10 text-[15px] text-black/60">
            Case studies for each project: <Link href="/works" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">see all our work</Link>.
          </p>
        </div>
      </section>

      {/* ── HOW TO CHOOSE (merged from the 'web development agency' brief, 27 Nov 2026) ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-[#f8f8f8] text-black`}>
        <div className="mx-auto max-w-[1100px]">
          <Label dark={false}>Choosing an Agency</Label>
          <Heading dark={false}>How to choose the best web development company in Dubai</Heading>
          <p className="mt-5 text-[16px] text-black/60 leading-relaxed max-w-[760px]">
            Search &ldquo;top 10 web design companies in Dubai&rdquo; and you&apos;ll find dozens of lists, most written by
            agencies on them. A better way to find the best website development company for your business: ask every
            agency on your shortlist the same six questions, including us.
          </p>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white">
            <table className="w-full min-w-[620px] text-left">
              <caption className="sr-only">Questions to ask a web development agency in Dubai</caption>
              <thead>
                <tr className="bg-black/[0.03]">
                  {["Question to ask", "A good answer", "A warning sign"].map((c) => (
                    <th key={c} scope="col" className="px-5 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase text-black/55">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHOOSE.map(([q, good, bad]) => (
                  <tr key={q} className="border-t border-black/8 align-top">
                    <th scope="row" className="px-5 py-4 font-medium text-[15px] text-black">{q}</th>
                    <td className="px-5 py-4 text-[15px] text-black/65">{good}</td>
                    <td className="px-5 py-4 text-[15px] text-black/60">{bad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-[15px] text-black/60 leading-relaxed">
            The agency that answers all six clearly is usually the right partner, whatever its place on a list. Our guide to the{" "}
            <Link href="/blog/best-website-development-company-dubai" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">best website development company in Dubai for your project</Link>{" "}
            compares freelancers, studios, agencies and remote teams. More detail:{" "}
            <Link href="/blog/how-to-choose-web-design-company-dubai" className="text-black font-medium underline underline-offset-4 decoration-black/25 hover:decoration-black">12 checks before you sign</Link>.
          </p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-black`}>
        <Grid />
        <div className="relative mx-auto max-w-[1400px] grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-20">
          <div>
            <Label>How It Works</Label>
            <Heading>Working with us from Dubai</Heading>
            <p className="mt-6 text-[15px] text-white/60 leading-relaxed">
              Choosing between agencies? Our <Link href="/blog/how-to-choose-web-design-company-dubai" className={LINK}>12 checks before you sign</Link> apply to us too.
            </p>
          </div>
          <ol className="border-t border-white/10">
            {PROCESS.map(([t, d]) => (
              <li key={t} className="border-b border-white/10 py-6 grid sm:grid-cols-[260px_1fr] gap-2 sm:gap-8">
                <h3 className="text-[18px] text-white" style={{ fontFamily: OPEN_SANS, fontWeight: 400 }}>{t}</h3>
                <p className="text-[15px] text-white/60 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── SCOPE BRIEF ── */}
      <ScopeSection
        heading="Dubai service websites: scope and project evidence"
        paras={[
          "A Dubai service website needs pages for the services buyers ask about and a clear next step from each page. For a bilingual build, confirm who will supply and approve the Arabic copy before agreeing the schedule.",
          "DocView in Al Qusais is an existing Dubai project with separate service pages, founder FAQs and an Arabic version. Elnyca Solutions is another Dubai project with distinct pages for its procurement, IT and trading business lines.",
          "For your written AED quote, use the form below to share your location, website type, current site and languages. Delivery is remote from Kozhikode, Kerala; we have no Dubai office.",
        ]}
        links={[
          ["DocView: Dubai service website case study", "/works/docview-business-services"],
          ["Elnyca: Dubai trading website case study", "/works/elnyca-solutions"],
          ["Compare website development options", "/website-development"],
          ["Website development for the wider UAE", "/website-development/web-development-company-uae"],
          ["Request a Dubai website quote", "#quote"],
        ]}
      />

      {/* ── QUOTE FORM ── */}
      <section id="quote" className={`relative py-14 sm:py-24 ${PAD} scroll-mt-20`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1200px] grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
          <div>
            <Label>Quote in AED</Label>
            <Heading>Tell us about your website</Heading>
            <p className="mt-6 text-[16px] text-white/60 leading-relaxed">
              The type of site, the languages and a site you like. We reply with questions, then a written scope and a
              written quote in AED.
            </p>
            <div className="mt-8 p-5" style={GLASS}>
              <p className="text-[14.5px] text-white/70 leading-relaxed">
                Based in Kerala? See <Link href={W} className={LINK}>website development in Kerala</Link>.
              </p>
            </div>
          </div>
          <ProjectQuoteForm
            idPrefix="wdxb"
            subject="website"
            leadType="website_dubai"
            location="website_dubai_form"
            messageHint="Your business, the pages and languages you need, and a website you like."
            types={[
              { id: "business", label: "Business website" },
              { id: "store", label: "Online store" },
              { id: "catalogue", label: "Product catalogue" },
              { id: "portal", label: "Portal / web app" },
              { id: "redesign", label: "Redesign" },
              { id: "unsure", label: "Not sure yet" },
            ]}
            places={["Dubai", "Abu Dhabi", "Sharjah", "Other UAE", "Saudi Arabia", "Qatar", "Other GCC"]}
          />
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`py-14 sm:py-24 ${PAD} bg-black`}>
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-20">
          <div>
            <Label>FAQ</Label>
            <Heading>Websites for Dubai businesses: questions</Heading>
          </div>
          <FaqList items={FAQS} />
        </div>
      </section>

      <RelatedReading slugs={["top-web-development-companies-dubai","web-development-company-dubai-reviews","website-design-dubai-process","website-development-cost-dubai-uae","dubai-company-website-checklist","web-development-company-dubai-contact"]} />

      <Footer />
      <StickyMobileCTA dark estimateLabel="Quote in AED" message="Hi Ivoniz, I need a website for my business in Dubai / UAE." />
    </main>
  );
}
