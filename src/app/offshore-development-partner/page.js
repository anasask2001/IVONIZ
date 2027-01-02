import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import RelatedReading from "@/components/blog/RelatedReading";
import { WEBSITE_ID, ORG_ID } from "@/lib/schema";
import { clientBySlug } from "@/lib/clients";
import { PillLink, StickyMobileCTA } from "@/components/comparison/Interactive";
import { PAD, OPEN_SANS, GLASS, waLink, Label, Heading, HeroTitle, Grid, PetalSketch, FaqList } from "@/components/site/SiteUI";
import { landingMetadata, ClientCard, LINK, LINK_DARK } from "@/components/site/LandingPage";
import MarketTable from "@/components/site/MarketTable";
import PartnershipForm from "@/components/offshore/PartnershipForm";

/* ════════════════════════════════════════════════════════════════
   /offshore-development-partner — B2B page for agencies and IT companies
   that outsource development (owner's copy, 2 Jan 2027).
   Ubersuggest, worldwide, 2 Jan 2027: white label web development 590 ·
   outsource web development 390 · offshore development company india 320 ·
   offshore web development 210 · white label website development services 210 ·
   offshore development partner 40. In the UAE alone each is about 10 a month,
   so the title targets the worldwide terms and the H1 speaks to the Gulf.
   Honesty: proof = the six live Gulf sites in lib/clients.js (direct clients,
   not agency work). No Gulf office. No client in Oman yet, so the Oman card
   describes the offer and doesn't claim past work.
   ════════════════════════════════════════════════════════════════ */

const URL = "https://ivoniz.com/offshore-development-partner";
const DESCRIPTION =
  "White-label and offshore web development from Kerala, India for agencies and IT companies in the UAE, Qatar, Oman and Saudi Arabia. 6 or 12-month contracts.";
const WA = "Hi Ivoniz, I'd like to talk about a development partnership for our company.";

export const metadata = landingMetadata({
  url: URL,
  title: "Offshore & White-Label Web Development Partner | Ivoniz LLP",
  ogTitle: "Offshore Development Partner for UAE, Qatar, Oman & Saudi Arabia",
  description: DESCRIPTION,
});

const h3Style = { fontFamily: OPEN_SANS, fontWeight: 400, letterSpacing: "-0.02em" };

const WHO = [
  "Digital marketing agencies receiving website projects.",
  "Web design agencies that need an external development team.",
  "IT companies looking to outsource development work.",
  "Business consultants who manage digital projects for their clients.",
  "Software companies requiring additional development capacity.",
  "Agencies with regular e-commerce and website development requirements.",
];

const SPLIT = [
  { who: "You keep", items: ["Your customers and the relationship with them", "Project requirements and priorities", "Your pricing to your own clients"] },
  { who: "We take care of", items: ["The agreed development work", "Technical implementation and testing", "Ongoing support after delivery"] },
];

const SERVICES = [
  { t: "Website Development", d: "From corporate websites to custom business platforms, we handle website development based on your project requirements, design specifications and delivery expectations.", href: "/website-development" },
  { t: "E-commerce Development", d: "We develop online stores and e-commerce platforms with product management, shopping functionality, order management and other required integrations.", href: "/website-development/ecommerce-website-development" },
  { t: "Custom Software Development", d: "Need a custom platform for your client? We help with the development of business applications, management systems, dashboards and customised web solutions.", href: "/software-development" },
  { t: "Mobile Application Development", d: "We support mobile application projects, including business applications and customer-facing mobile platforms.", href: "/mobile-app-development" },
  { t: "WordPress, Shopify & CMS Development", d: "We handle CMS-based website development, customisation, theme development, functionality improvements and ongoing maintenance.", href: "/website-development/wordpress-website-development" },
  { t: "Digital Marketing & SEO Support", d: "We can also support agreed digital marketing, website optimisation and SEO requirements as part of a broader development partnership.", href: "/digital-marketing/seo-services" },
];

const STEPS = [
  ["Initial Discussion", "We understand your company, the type of projects you receive, your technical requirements and the level of support you need."],
  ["Partnership & Agreement", "We discuss the working arrangement, responsibilities, pricing, communication process and contract duration before starting."],
  ["Project Allocation", "You share your project requirements, specifications, designs and timelines. We review the work and plan the development process."],
  ["Development & Updates", "Our team handles the agreed development tasks and provides regular progress updates to your company."],
  ["Testing & Delivery", "We test the completed work, address agreed revisions and hand over the deliverables according to the project agreement."],
  ["Ongoing Support", "We continue working together throughout the partnership, handling new project requirements and agreed technical support."],
];

const CONTRACTS = [
  { n: "6", t: "6-Month Development Partnership", d: "Suitable for companies looking for consistent development support over a six-month working period.", fit: "A good first contract if you want to see how we work before committing for longer." },
  { n: "12", t: "12-Month Development Partnership", d: "Designed for agencies and businesses that regularly receive development projects and need a long-term technical partner.", fit: "Better if projects reach you every month and you want to plan resources for the year." },
];

const MARKETS = [
  { t: "UAE – Dubai, Abu Dhabi & Sharjah", d: "Supporting UAE-based digital agencies, IT companies and businesses with ongoing website, e-commerce and software development requirements.", time: "India is 1.5 hours ahead", href: "/website-development/web-development-company-uae", link: "Website development for the UAE" },
  { t: "Qatar – Doha", d: "Working with Qatar-based companies that need reliable offshore technical support for their client projects and business platforms.", time: "India is 2.5 hours ahead", href: "/website-development/website-development-company-qatar", link: "Website development for Qatar" },
  { t: "Oman – Muscat & Beyond", d: "For Omani agencies and businesses that want to manage their website development, e-commerce and digital project requirements through an offshore partnership.", time: "India is 1.5 hours ahead", href: "/website-development/website-development-company-oman", link: "Website development for Oman" },
  { t: "Saudi Arabia – Riyadh, Jeddah & Dammam", d: "Providing development support for Saudi companies looking to outsource technical work and establish a consistent development arrangement.", time: "India is 2.5 hours ahead", href: "/website-development/website-development-company-saudi-arabia", link: "Website development for Saudi Arabia" },
];

const WHY = [
  ["A Single Point of Technical Partnership", "Instead of coordinating multiple independent developers, you have one development partner for your agreed project requirements."],
  ["Flexible Project Handling", "We work according to the project scope, technical specifications and delivery schedules agreed with your company."],
  ["Long-Term Working Relationship", "Our contract-based approach is designed to support ongoing business requirements rather than isolated assignments."],
  ["Confidential Project Handling", "We respect the confidentiality of partner and client information. Confidentiality agreements and project ownership terms can be established as part of the partnership."],
  ["Multiple Development Capabilities", "From business websites and online stores to custom software and mobile applications, we can support different technical requirements."],
  ["Based in India, Working Internationally", "Our development operations are based in Kerala, India, allowing us to work with international companies through a remote collaboration model."],
];

const PROOF = ["elnyca-solutions", "capitalcore", "gaming-qatar", "technical-trade-co", "docview-business-services", "sky-pure-water"].map(clientBySlug).filter(Boolean);

const FAQS = [
  { q: "Do you work directly with international companies?", a: "Yes. We work with companies in international markets through remote development and contract-based partnerships." },
  { q: "Can you handle projects received by our company from our clients?", a: "Yes. We can take responsibility for the agreed technical development work while your company manages its client relationships and project coordination." },
  { q: "Can you work under our company brand?", a: "White-label working arrangements can be discussed and agreed before the partnership begins." },
  { q: "What is white-label web development?", a: "It means another company does the development and you deliver it to your client under your own brand. What we can say publicly, who talks to the client and who owns the finished work are agreed in writing first." },
  { q: "What is the minimum contract duration?", a: "Our preferred partnership arrangements start from six months, with twelve-month contracts also available." },
  { q: "Do you accept individual website projects?", a: "Our main focus on this page is long-term development partnerships. Individual project requirements can be discussed separately." },
  { q: "Where is your development team located?", a: "Our company, Ivoniz LLP, is based in Kerala, India. We collaborate remotely with international business partners." },
  { q: "Do you have an office in the UAE, Qatar, Oman or Saudi Arabia?", a: "No. Our team is in Kozhikode, Kerala. India is 1.5 hours ahead of the UAE and Oman, and 2.5 hours ahead of Qatar and Saudi Arabia, so most of the working day overlaps." },
  { q: "How is the pricing decided?", a: "Pricing depends on the project volume, technical requirements, resources required and contract duration. We discuss the scope and provide a proposal before starting." },
  { q: "How do we protect our clients and their information?", a: "A confidentiality agreement and project ownership terms can be part of the partnership. Ask for both at the agreement stage, before you share any client details." },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "Offshore Development Partnership",
      alternateName: "White-label web development",
      serviceType: "Offshore software and web development",
      description: DESCRIPTION,
      provider: { "@id": ORG_ID },
      areaServed: ["United Arab Emirates", "Qatar", "Oman", "Saudi Arabia"].map((name) => ({ "@type": "Country", name })),
      audience: { "@type": "BusinessAudience", audienceType: "Digital agencies, web design agencies and IT companies" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Offshore development services",
        itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.t, url: `https://ivoniz.com${s.href}` } })),
      },
    },
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: "Offshore Development Partner for UAE, Qatar, Oman & Saudi Arabia",
      description: DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": `${URL}#service` },
      publisher: { "@id": ORG_ID },
      breadcrumb: { "@id": `${URL}#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://ivoniz.com/" },
        { "@type": "ListItem", position: 2, name: "Offshore Development Partner", item: URL },
      ],
    },
    { "@type": "FAQPage", "@id": `${URL}#faq`, mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
  ],
};

export default function OffshorePartnerPage() {
  return (
    <main id="main-content" className="bg-black text-white overflow-x-hidden">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className={`relative pt-28 sm:pt-40 pb-12 sm:pb-20 ${PAD} overflow-hidden`} style={{ background: "#060606" }}>
        <Grid />
        <PetalSketch className="hidden lg:block absolute right-[4%] top-[16%] w-[280px]" />
        <div className="relative mx-auto max-w-[1400px]">
          <Breadcrumbs dark items={[{ label: "Offshore Development Partner", href: "/offshore-development-partner" }]} />
          <div className="mt-8"><Label>For agencies and IT companies</Label></div>
          <HeroTitle outline="for UAE, Qatar, Oman & Saudi Arabia">Offshore Development Partner</HeroTitle>
          <p className="mt-8 text-[20px] sm:text-[26px] text-white leading-snug max-w-[820px]" style={{ fontFamily: OPEN_SANS, fontWeight: 300 }}>
            Your projects. Our development team. One long-term partnership.
          </p>
          <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end">
            <div className="text-white/65 text-[16px] sm:text-[17px] leading-relaxed max-w-[760px] grid gap-4">
              <p>Finding a reliable development team to handle your projects should not be difficult.</p>
              <p>
                Ivoniz LLP works with digital agencies, IT companies, marketing agencies and businesses across the Middle
                East that need dependable technical support for their ongoing projects.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <PillLink href="#quote" solid label="Discuss a Partnership" location="hero" />
              <PillLink href={waLink(WA)} external event="whatsapp_click" label="Talk to Our Team" location="hero" icon={<FaWhatsapp aria-hidden="true" />} />
            </div>
          </div>
          <ul className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-white/10">
            {["6 or 12-month contracts", "White-label terms available", "Confidentiality agreement available", "Working hours that overlap with the Gulf"].map((t) => (
              <li key={t} className="border-e border-b border-white/10 px-5 py-4 text-[14.5px] text-white/80">{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── INTRO + WHO IT'S FOR (light) ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-[#f8f8f8] text-black`}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <div>
            <Label dark={false}>Who Can Partner With Us</Label>
            <Heading dark={false}>More development work than your team can comfortably handle?</Heading>
            <div className="mt-6 grid gap-4 text-[16px] text-black/65 leading-relaxed">
              <p>
                Based in Kerala, India, we work as an offshore development partner, helping international companies manage
                their website, e-commerce, software and mobile application development requirements without having to
                build and maintain an entire in-house technical team.
              </p>
              <p>
                Whether you receive projects from your own clients or need additional development resources for your
                business, our team can work alongside you to handle the technical execution.
              </p>
              <p className="text-black font-medium">We focus on building long-term working relationships, not just completing individual projects.</p>
            </div>
          </div>
          <div>
            <h3 className="text-[19px] text-black" style={h3Style}>Our offshore development partnership is suitable for:</h3>
            <ul className="mt-5 border-t border-black/10">
              {WHO.map((t) => <li key={t} className="border-b border-black/10 py-4 text-[16px] text-black/75">{t}</li>)}
            </ul>
            <p className="mt-6 text-[15.5px] text-black/65 leading-relaxed">
              If your company receives more development work than your existing team can comfortably handle, we would be
              happy to <a href="#quote" className={LINK_DARK}>discuss a suitable arrangement</a>.
            </p>
          </div>
        </div>
      </section>

      {/* ── YOU / WE ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-black overflow-hidden`}>
        <Grid />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20">
            <div>
              <Label>Working Together</Label>
              <Heading>A development partner that works alongside your business</Heading>
            </div>
            <div className="grid gap-4 text-[16px] text-white/65 leading-relaxed">
              <p>Running a digital agency or IT company often means handling multiple projects, meeting deadlines and managing different client requirements.</p>
              <p>Building a full development team for every requirement can increase operational costs and management responsibilities. That&apos;s where Ivoniz comes in.</p>
              <p>We work with companies that prefer to outsource their development requirements to a dedicated technology partner in India.</p>
            </div>
          </div>
          <div className="mt-10 sm:mt-14 grid md:grid-cols-2 gap-3">
            {SPLIT.map((s) => (
              <div key={s.who} className="p-6 sm:p-9" style={GLASS}>
                <h3 className="text-[24px] text-white" style={h3Style}>{s.who}</h3>
                <ul className="mt-5 border-t border-white/10">
                  {s.items.map((t) => <li key={t} className="border-b border-white/10 py-3.5 text-[15.5px] text-white/75">{t}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-8 text-[17px] text-white/85">Our aim is to become a dependable extension of your business.</p>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className={`relative py-14 sm:py-24 ${PAD} scroll-mt-20`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[820px] mb-8 sm:mb-12">
            <Label>Services</Label>
            <Heading>Our offshore development services</Heading>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-s border-white/10">
            {SERVICES.map((s) => (
              <Link key={s.t} href={s.href} className="group border-e border-b border-white/10 p-6 sm:p-8 flex flex-col hover:bg-white/[0.03] transition-colors">
                <h3 className="text-[20px] text-white leading-snug" style={h3Style}>{s.t}</h3>
                <p className="mt-3 text-[14.5px] text-white/60 leading-relaxed flex-1">{s.d}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] text-white/70 group-hover:text-white">See the service <FiArrowUpRight aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROOF (light) ── */}
      <section className={`py-14 sm:py-24 ${PAD} bg-white text-black`}>
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[820px] mb-8 sm:mb-12">
            <Label dark={false}>Our Work</Label>
            <Heading dark={false}>Gulf websites our team has built</Heading>
            <p className="mt-5 text-[16px] text-black/60 leading-relaxed">
              Don&apos;t take our word for the quality. Open these live sites on your phone. We built them for our own
              clients in the UAE, Qatar and Saudi Arabia, including Arabic and English versions.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {PROOF.map((c) => <ClientCard key={c.slug} c={c} />)}
          </div>
          <p className="mt-10 text-[15px] text-black/60">What we did on each project: <Link href="/works" className={LINK_DARK}>read the case studies</Link>.</p>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className={`relative py-14 sm:py-24 ${PAD} scroll-mt-20`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-20">
          <div>
            <Label>How It Works</Label>
            <Heading>How our partnership works</Heading>
            <p className="mt-6 text-[15px] text-white/60 leading-relaxed">We keep the working arrangement straightforward so that both companies understand their responsibilities.</p>
            <div className="mt-8"><PillLink href="#quote" label="Start with a discussion" location="process" /></div>
          </div>
          <ol className="border-t border-white/10">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="border-b border-white/10 py-6 grid sm:grid-cols-[44px_230px_1fr] gap-2 sm:gap-6">
                <span className="text-[13px] text-white/55 tabular-nums sm:pt-1" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-[18px] text-white" style={h3Style}>{t}</h3>
                <p className="text-[15px] text-white/60 leading-relaxed">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── CONTRACTS ── */}
      <section id="contracts" className={`relative py-14 sm:py-24 ${PAD} bg-black overflow-hidden scroll-mt-20`}>
        <Grid />
        <div className="relative mx-auto max-w-[1400px]">
          <div className="max-w-[820px]">
            <Label>Contracts</Label>
            <Heading>Long-term development contracts</Heading>
            <div className="mt-6 grid gap-4 text-[16px] text-white/65 leading-relaxed">
              <p>We primarily focus on long-term development partnerships rather than one-time outsourcing arrangements.</p>
              <p>Our contract-based working model helps both companies plan resources, manage workloads and maintain a consistent development process.</p>
            </div>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-3">
            {CONTRACTS.map((c) => (
              <article key={c.n} className="p-6 sm:p-10 flex flex-col" style={GLASS}>
                <p aria-hidden="true" className="text-white leading-none" style={{ fontFamily: OPEN_SANS, fontWeight: 300, fontSize: "clamp(64px, 8vw, 112px)", letterSpacing: "-0.04em" }}>{c.n}<span className="text-[18px] text-white/55 tracking-normal ms-3">months</span></p>
                <h3 className="mt-6 text-[22px] text-white" style={h3Style}>{c.t}</h3>
                <p className="mt-3 text-[15.5px] text-white/65 leading-relaxed">{c.d}</p>
                <p className="mt-4 text-[14.5px] text-white/55 leading-relaxed flex-1">{c.fit}</p>
                <div className="mt-8"><PillLink href="#quote" label={`Discuss a ${c.n}-month contract`} location={`contract_${c.n}`} /></div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[15.5px] text-white/70 leading-relaxed max-w-[820px]">The scope of work, allocated resources, monthly charges, deliverables and support responsibilities are agreed before the contract begins.</p>
        </div>
      </section>

      {/* ── COMPARISON (light) ── */}
      <MarketTable
        label="Compare"
        heading="In-house team, freelancers or an offshore partner?"
        intro="Each one suits a different situation. This is where a contract with an offshore development company in India makes sense, and where it doesn't."
        cols={["Option", "Works well when", "What to think about"]}
        rows={[
          ["Hire in-house", "You have full-time development work all year and want people in your office", "Salaries, hiring time and equipment continue in the quiet months too"],
          ["Use freelancers", "You have one small, clearly defined job", "You coordinate each person yourself, and need a backup if someone is unavailable"],
          ["Offshore partner", "Projects arrive regularly and need several skills", "Requirements must be written clearly, because the team works remotely"],
        ]}
        footer={<>Only have a single website to build? You don&apos;t need a contract for that. See <Link href="/website-development" className={LINK_DARK}>website development</Link>.</>}
      />

      {/* ── MARKETS ── */}
      <section className={`relative py-14 sm:py-24 ${PAD}`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1400px]">
          <div className="max-w-[820px] mb-8 sm:mb-12">
            <Label>Where We Work</Label>
            <Heading>Supporting companies across the Middle East</Heading>
            <p className="mt-5 text-white/60 text-[16px] leading-relaxed">We work from India and support companies looking for offshore development resources across different international markets.</p>
          </div>
          <div className="grid md:grid-cols-2 border-t border-s border-white/10">
            {MARKETS.map((m) => (
              <article key={m.t} className="border-e border-b border-white/10 p-6 sm:p-8 flex flex-col">
                <h3 className="text-[20px] text-white leading-snug" style={h3Style}>{m.t}</h3>
                <p className="mt-3 text-[15px] text-white/60 leading-relaxed flex-1">{m.d}</p>
                <p className="mt-5 text-[13.5px] text-white/55">Time difference: {m.time}</p>
                <p className="mt-2 text-[14px]"><Link href={m.href} className={LINK}>{m.link}</Link></p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-[15.5px] text-white/65 leading-relaxed max-w-[820px]">We are also open to working with companies in other international markets where our services and working arrangements are a suitable fit.</p>
        </div>
      </section>

      {/* ── WHY ── */}
      <section className={`relative py-14 sm:py-24 ${PAD} bg-[#f8f8f8] text-black`}>
        <div className="mx-auto max-w-[1100px]">
          <Label dark={false}>Why Ivoniz</Label>
          <Heading dark={false}>Why work with Ivoniz LLP?</Heading>
          <div className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-8">
            {WHY.map(([t, d]) => (
              <div key={t} className="border-t border-black/10 pt-5">
                <h3 className="text-[19px] text-black" style={h3Style}>{t}</h3>
                <p className="mt-2 text-[15px] text-black/65 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[15.5px] text-black/65">Want to know who you&apos;d be working with? Read <Link href="/about" className={LINK_DARK}>about Ivoniz</Link> and its <Link href="/about/founder" className={LINK_DARK}>founder</Link>.</p>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`py-14 sm:py-24 ${PAD}`} style={{ background: "#0a0a0a" }}>
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-20">
          <div>
            <Label>FAQ</Label>
            <Heading>Frequently asked questions</Heading>
          </div>
          <FaqList items={FAQS} />
        </div>
      </section>

      {/* ── CLOSING + FORM ── */}
      <section id="quote" className={`relative py-14 sm:py-24 ${PAD} bg-black scroll-mt-20`}>
        <div className="mx-auto max-w-[1300px] grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start">
          <div>
            <Label>Discuss Your Partnership</Label>
            <Heading>Let&apos;s build a long-term development partnership</Heading>
            <div className="mt-6 grid gap-4 text-[16px] text-white/65 leading-relaxed">
              <p>Looking for a reliable development company in India to handle your ongoing projects?</p>
              <p>Let&apos;s discuss your business requirements, understand your workflow and see how Ivoniz LLP can support your company as an offshore development partner.</p>
              <p>Whether you are a digital agency in Dubai, an IT company in Qatar, a business in Oman or an agency in Saudi Arabia, we are open to building a professional working relationship.</p>
              <p className="text-white">Tell us about your company and the type of development support you need.</p>
            </div>
            <dl className="mt-8 border-t border-white/10 text-[15px]">
              <div className="flex gap-4 border-b border-white/10 py-3.5"><dt className="w-20 text-white/55">Email</dt><dd><a href="mailto:info@ivoniz.com?subject=Development%20partnership" className={LINK}>info@ivoniz.com</a></dd></div>
              <div className="flex gap-4 border-b border-white/10 py-3.5"><dt className="w-20 text-white/55">Website</dt><dd><Link href="/" className={LINK}>www.ivoniz.com</Link></dd></div>
            </dl>
            <p className="mt-6 text-[14.5px] text-white/55">Ivoniz LLP – Design. Build. Market.</p>
          </div>
          <PartnershipForm />
        </div>
      </section>

      <RelatedReading slugs={["who-owns-your-website-domain-hosting", "website-for-saudi-arabia-qatar-gcc", "what-a-business-website-should-include"]} />
      <Footer />
      <StickyMobileCTA dark estimateLabel="Discuss Partnership" whatsappLabel="WhatsApp" message={WA} />
    </main>
  );
}
