import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════════
   /blog/website-development-uae-rules
   Owns: "website development uae", "uae website requirements",
   ".ae domain for business", "vat inclusive prices website uae".
   Volumes unavailable (tool quota, Dec 2026).
   Angle: what's different about building a website for a UAE business.
   Legal facts are hedged and sourced to official pages; not legal advice.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "website-development-uae-rules";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "different", label: "What's different in the UAE" },
  { id: "domain", label: "Domain: .ae or .com" },
  { id: "prices", label: "Prices and VAT" },
  { id: "data", label: "Personal data and forms" },
  { id: "selling", label: "Selling online" },
  { id: "arabic", label: "Arabic and English" },
  { id: "practical", label: "Hosting, payments and WhatsApp" },
  { id: "checklist", label: "Checklist" },
];

const ROWS = [
  ["Domain", ".ae or .com in the company's name", "Shows you're local; you own it"],
  ["Prices", "VAT-inclusive prices for consumers", "FTA requirement for VAT-registered businesses"],
  ["Forms", "Privacy policy, consent, only the data you need", "UAE data protection law (PDPL)"],
  ["Online store", "Clear terms, delivery, returns, contact details", "UAE e-commerce law and customer trust"],
  ["Language", "Arabic where your customers need it", "Reach and trust, especially with government and older buyers"],
  ["Payments", "A UAE-supported gateway, AED pricing", "Cards and wallets customers already use"],
  ["Contact", "WhatsApp, phone and a real address", "How UAE customers prefer to reach a business"],
];

const FAQS = [
  { q: "Do I need a .ae domain for a UAE business website?", a: "No, a .com works. A .ae domain tells visitors you're UAE-focused, and second-level .ae domains are open to most registrants through accredited registrars. Some zones such as co.ae have their own eligibility rules. Whichever you choose, register it in your company's name." },
  { q: "Do prices on a UAE website have to include VAT?", a: "If your business is VAT-registered, the Federal Tax Authority says prices shown to consumers must include VAT, which is 5% for most goods and services. Check your own position with your accountant or tax agent." },
  { q: "Does the UAE have a data protection law for websites?", a: "Yes. Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data applies to many businesses; DIFC and ADGM have their own regimes. In practice your website should have a privacy policy, collect only the data it needs and ask for consent where required. Take legal advice for your specific case." },
  { q: "Is an Arabic version of my website required?", a: "Not by a general rule for every business website. Many UAE businesses add Arabic because it helps them reach and win the trust of Arabic-speaking customers, and some sectors or government-facing work expect it." },
  { q: "How long does website development take for a UAE business?", a: "A starter business site often takes 2–3 weeks, a larger corporate site 3–6 weeks, and a site with a custom design, several languages or advanced features 6–10 weeks. Arabic content and approvals are usually what stretches the timeline." },
];

const RELATED = [
  { label: "Web development company for UAE businesses", href: `${W}/web-development-company-uae`, note: "How we build sites for companies across the emirates." },
  { label: "Arabic and English bilingual website guide", href: "/blog/arabic-english-bilingual-website-guide", note: "Planning right-to-left pages properly." },
  { label: "Payment gateways in the UAE", href: "/blog/payment-gateways-uae", note: "Choosing how customers pay online." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      sources={[
        ["UAE Federal Tax Authority: VAT", "https://tax.gov.ae/en/taxes/Vat.aspx"],
        ["WAM: FTA says businesses must display prices inclusive of VAT", "https://www.wam.ae/en/article/hszr6ptm-fta-businesses-must-display-prices-inclusive-vat"],
        ["u.ae: Data protection laws", "https://u.ae/en/about-the-uae/digital-uae/data/data-protection-laws"],
        ["UAE Legislation: Federal Decree-Law No. 45 of 2021", "https://uaelegislation.gov.ae/en/legislations/1972/download"],
        ["u.ae: E-commerce", "https://u.ae/en/information-and-services/business/Managing-and-growing-your-business/ecommerce"],
        ["UAE Legislation: Federal Decree-Law No. 14 of 2023 (trading by modern technological means)", "https://uaelegislation.gov.ae/en/legislations/2150/download"],
      ]}
      cta={{
        title: "Build a website that fits the UAE",
        text: "We build business websites and online stores for UAE companies, with Arabic, AED pricing, WhatsApp and UAE payment gateways planned in from the start.",
        button: "Talk about my website",
        href: `${W}/web-development-company-uae`,
        message: "Hi Ivoniz, I need a website for my UAE business. Can we talk about what it should include?",
      }}
    >
      <p>
        Website development in the UAE looks like website development anywhere: design, pages, forms, hosting. The
        differences are in the details. Your prices may need to include VAT, your forms collect personal data under UAE
        law, your customers may expect Arabic, and they&apos;ll want to reach you on WhatsApp.
      </p>
      <p>
        This guide covers what to plan for before you build. It&apos;s practical, not legal advice: for anything that
        affects your licence or tax position, check with your accountant or lawyer.
      </p>

      <h2 id="different">What&apos;s different in the UAE</h2>
      <ArticleTable
        caption="What a UAE business website should plan for, and why."
        cols={["Area", "What to plan", "Why"]}
        rows={ROWS}
      />

      <h2 id="domain">Domain: .ae or .com</h2>
      <p>
        Both work. A .ae domain signals that you&apos;re UAE-focused, and second-level .ae names are open to most
        registrants through accredited registrars. Some zones, such as co.ae, have their own eligibility rules. A .com
        is fine if you also sell outside the UAE.
      </p>
      <p>
        More important than the ending: register the domain in your company&apos;s name and keep the login. Our guide to{" "}
        <Link href="/blog/who-owns-your-website-domain-hosting">who owns your website, domain and hosting</Link> explains
        why.
      </p>

      <h2 id="prices">Prices and VAT</h2>
      <p>
        VAT in the UAE is 5% for most goods and services. The Federal Tax Authority has said VAT-registered businesses
        must show consumers prices that include VAT. If your website lists prices, a product catalogue or an online
        store, plan for this from the start, so prices, checkout and invoices all match.
      </p>

      <h2 id="data">Personal data and forms</h2>
      <p>
        Every contact form collects personal data. The UAE&apos;s federal data protection law, Federal Decree-Law No. 45
        of 2021, applies to many businesses; companies in DIFC and ADGM fall under those free zones&apos; own data
        protection rules. For a typical business website this means:
      </p>
      <ul>
        <li>A privacy policy that says what you collect, why and who you share it with</li>
        <li>Forms that ask only for what you need</li>
        <li>Consent before marketing messages, and a clear cookie notice if you use tracking</li>
        <li>Secure hosting with HTTPS</li>
      </ul>

      <h2 id="selling">Selling online</h2>
      <p>
        If you sell through your website, the UAE&apos;s law on trading by modern technological means (Federal
        Decree-Law No. 14 of 2023) is the starting point. Whatever your licence type, customers expect clear terms,
        delivery and returns policies, prices in AED and a way to contact you. Check what your trade licence covers
        before you launch an online store; our{" "}
        <Link href="/blog/ecommerce-website-cost-uae">e-commerce website cost guide</Link> covers the build itself.
      </p>

      <h2 id="arabic">Arabic and English</h2>
      <p>
        Most UAE business websites start in English. Arabic is worth adding when your customers, partners or tenders
        need it. Done properly it means right-to-left layouts, Arabic fonts and text checked by a native speaker, not a
        machine translation pasted in. Our{" "}
        <Link href="/blog/arabic-english-bilingual-website-guide">bilingual website guide</Link> goes through the
        planning.
      </p>

      <h2 id="practical">Hosting, payments and WhatsApp</h2>
      <ul>
        <li><strong>Hosting:</strong> choose fast hosting with a data centre or CDN close to the Gulf, so pages load quickly in the UAE.</li>
        <li><strong>Payments:</strong> use a gateway that supports UAE cards and AED settlement. See our <Link href="/blog/payment-gateways-uae">UAE payment gateway guide</Link>.</li>
        <li><strong>WhatsApp:</strong> many UAE customers prefer to message first. A WhatsApp button that opens a ready-written message brings more enquiries than a form alone. See <Link href="/blog/whatsapp-business-uae">WhatsApp for UAE businesses</Link>.</li>
      </ul>

      <h2 id="checklist">Checklist</h2>
      <Callout title="Before you launch a UAE business website">
        <ul>
          <li>Domain and hosting registered in the company&apos;s name</li>
          <li>Trade name on the site matches your licence</li>
          <li>Prices shown with VAT, if you&apos;re VAT-registered and selling to consumers</li>
          <li>Privacy policy, cookie notice and form consent in place</li>
          <li>Terms, delivery and returns pages if you sell online</li>
          <li>Arabic pages checked by a native speaker, if you have them</li>
          <li>WhatsApp, phone, email and address easy to find</li>
          <li>Google Business Profile set up with the same details</li>
        </ul>
      </Callout>
      <p>
        We build websites for UAE businesses from our team in Kozhikode, Kerala. We have no office in the UAE; projects
        run on WhatsApp and video calls in Gulf working hours. See our{" "}
        <Link href={`${W}/web-development-company-uae`}>UAE web development page</Link> for what&apos;s included.
      </p>
    </ArticleLayout>
  );
}
