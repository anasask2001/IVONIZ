import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";
import { CATALOGUE_PACKAGES, WP_DUBAI_RANGE } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /blog/dubai-company-website-checklist
   Owns: "dubai company website", "website for new company in dubai",
   "free zone company website". Volumes unavailable (tool quota, Dec 2026).
   Angle: the first website for a newly licensed Dubai company (mainland or
   free zone), in the order to do things. Doesn't repeat trustworthy-website-uae
   or what-a-business-website-should-include; links to them instead.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "dubai-company-website-checklist";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "order", label: "Do things in this order" },
  { id: "name", label: "Name, licence and domain" },
  { id: "email", label: "Company email" },
  { id: "pages", label: "The first pages" },
  { id: "legal", label: "Legal pages" },
  { id: "google", label: "Google and maps" },
  { id: "budget", label: "Budget for a first site" },
];

const ORDER = [
  ["1", "Trade licence issued", "Your trade name is final; build around it"],
  ["2", "Domain registered", "In the company's name, matching the trade name"],
  ["3", "Company email set up", "name@yourcompany.ae or .com, not a free address"],
  ["4", "Website built and launched", "A small site done properly beats a big one half-done"],
  ["5", "Google Business Profile", "Same name, address and phone as the website"],
  ["6", "Social profiles linked", "Pointing to the website, with matching details"],
];

const FAQS = [
  { q: "Does a new Dubai company need a website?", a: "Not by law in most cases, but clients, banks and partners usually look for one. A simple, accurate site with your trade name, services and contact details makes a new company easier to trust." },
  { q: "Should my website name match my trade licence?", a: "Your website should show the trade name exactly as it appears on your licence, even if you also use a shorter brand name. Customers and partners often check one against the other." },
  { q: "Can a free zone company have a website that sells in Dubai?", a: "A free zone company can have a website, but what it may sell and to whom depends on its licence activities. Check with your free zone authority before you add an online store or sell to customers on the mainland." },
  { q: "How much does a first website cost for a Dubai company?", a: `A small business website in Dubai typically costs ${WP_DUBAI_RANGE}, depending on pages, design and languages. A simple product catalogue site is often ${CATALOGUE_PACKAGES[0].aed}. These are market ranges, not fixed prices.` },
];

const RELATED = [
  { label: "Website development company in Dubai", href: `${W}/website-development-company-dubai`, note: "What we build for Dubai businesses." },
  { label: "How to make a UAE website trustworthy", href: "/blog/trustworthy-website-uae", note: "The details visitors check." },
  { label: "What a business website should include", href: "/blog/what-a-business-website-should-include", note: "Page by page." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      cta={{
        title: "Launch your Dubai company's website",
        text: "We build first websites for new Dubai companies: trade name, services, WhatsApp, Google profile and legal pages, set up in your name.",
        button: "Start my company website",
        href: `${W}/website-development-company-dubai#quote`,
        message: "Hi Ivoniz, I've just set up a company in Dubai and need our first website. Can you help?",
      }}
    >
      <p>
        You&apos;ve got the trade licence. Now clients, banks and partners will search for your company, and the first
        thing they look for is a website. It doesn&apos;t need to be big. It needs to be accurate, quick to load and easy
        to contact you from.
      </p>
      <p>
        This checklist is for new Dubai companies, mainland or free zone, setting up their first website. It covers what
        to do and in what order.
      </p>

      <h2 id="order">Do things in this order</h2>
      <ArticleTable
        caption="The order that avoids redoing work."
        cols={["Step", "What", "Why"]}
        rows={ORDER}
      />

      <h2 id="name">Name, licence and domain</h2>
      <p>
        Show your trade name on the website exactly as it appears on your licence, usually in the footer and on the About
        or Contact page. You can still lead with a shorter brand name in the logo.
      </p>
      <p>
        Register the domain as soon as the trade name is final, in the company&apos;s name, with logins you control. A .ae
        domain signals that you&apos;re UAE-focused; a .com works if you also trade abroad. See our{" "}
        <Link href="/blog/website-development-uae-rules">UAE website development guide</Link> for .ae domains, VAT and data
        protection.
      </p>

      <h2 id="email">Company email</h2>
      <p>
        Set up email on your own domain before the site launches. An address like hello@yourcompany.ae looks established;
        a free webmail address makes a new company look temporary. Use the same address on the website, your Google
        profile and your business cards.
      </p>

      <h2 id="pages">The first pages</h2>
      <p>A new company can launch with five pages and add more later:</p>
      <ul>
        <li><strong>Home:</strong> what you do, for whom, and how to contact you</li>
        <li><strong>Services:</strong> one section or page per service</li>
        <li><strong>About:</strong> who&apos;s behind the company and why clients can trust you</li>
        <li><strong>Contact:</strong> WhatsApp, phone, email, address and a short form</li>
        <li><strong>Privacy policy:</strong> required as soon as a form collects personal data</li>
      </ul>
      <p>
        A new company has no reviews or case studies yet, and that&apos;s fine. Don&apos;t invent them. Show your team&apos;s
        experience and your licence details instead, and add real client work as it comes. Our guide to{" "}
        <Link href="/blog/what-a-business-website-should-include">what a business website should include</Link> covers
        each page in more detail.
      </p>

      <h2 id="legal">Legal pages</h2>
      <Callout title="Legal pages most new companies need">
        <ul>
          <li>Privacy policy, covering the data your forms collect</li>
          <li>Terms of use, or terms of sale if you sell online</li>
          <li>Cookie notice, if you use analytics or ad tracking</li>
          <li>Refund and delivery policies, if you sell online</li>
        </ul>
      </Callout>
      <p>
        Have these checked for your activity and jurisdiction, especially if you&apos;re in DIFC or ADGM, which have their
        own data protection rules.
      </p>

      <h2 id="google">Google and maps</h2>
      <p>
        Once the website is live, set up a Google Business Profile if customers can visit your premises or you serve an
        area. Use exactly the same company name, address and phone number as your website. Matching details across your
        website, Google and social profiles help Google trust that they all belong to one business.
      </p>
      <p>
        If you have a flexi-desk or a virtual office, check Google&apos;s rules before adding a public address. Our{" "}
        <Link href="/blog/trustworthy-website-uae">guide to a trustworthy UAE website</Link> covers the other details
        visitors look for.
      </p>

      <h2 id="budget">Budget for a first site</h2>
      <p>
        A small business website in Dubai typically costs <strong>{WP_DUBAI_RANGE}</strong>, depending on the number of
        pages, the design and whether you need Arabic. A simple product catalogue site is often{" "}
        <strong>{CATALOGUE_PACKAGES[0].aed}</strong>. These are market ranges; see our{" "}
        <Link href="/blog/website-development-cost-dubai-uae">Dubai website cost guide</Link> for the detail.
      </p>
      <p>
        We build first websites for Dubai companies from our team in Kozhikode, Kerala. We have no office in Dubai;
        projects run on WhatsApp and video calls in Gulf working hours, and every account is set up in your
        company&apos;s name.
      </p>
    </ArticleLayout>
  );
}
