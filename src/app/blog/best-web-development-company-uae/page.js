import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════════
   /blog/best-web-development-company-uae
   Owns: "best web development company in uae", "compare website quotes uae",
   "website quote checklist". Volumes unavailable (tool quota, Dec 2026).
   Angle: the best company shows up in the quote; a line-by-line comparison
   table. Feeds /website-development/web-development-company-uae. VAT fact
   from the FTA (prices shown to consumers include VAT; 5% rate).
   ════════════════════════════════════════════════════════════════ */

const SLUG = "best-web-development-company-uae";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "quote-tells", label: "The quote tells you who's best" },
  { id: "brief", label: "Send everyone the same brief" },
  { id: "compare", label: "The comparison table" },
  { id: "gaps", label: "Where cheap quotes cut corners" },
  { id: "call", label: "The follow-up call" },
  { id: "decide", label: "Making the decision" },
];

const LINES = [
  ["Pages", "Every page named, with the language of each", "\"Up to 10 pages\""],
  ["Design", "Custom design or a named template, plus revision rounds", "No mention of revisions"],
  ["Content", "Who writes, translates and supplies photos", "Silent on content"],
  ["Arabic", "Arabic pages designed and checked, not just translated", "\"Arabic available\""],
  ["Features", "Each feature named: forms, WhatsApp, booking, store, CRM", "\"All features you need\""],
  ["SEO setup", "Titles, descriptions, redirects, sitemap, speed", "\"SEO friendly\" or ranking promises"],
  ["Hosting and domain", "Whose name, yearly cost, who renews", "\"Free hosting\" with no details"],
  ["Support", "What's covered after launch, for how long, at what cost", "\"Support available\""],
  ["Ownership", "Domain, hosting, code and logins in your name", "Not mentioned"],
  ["Timeline", "Dates for each stage, and what they need from you", "\"2–4 weeks\" with no stages"],
  ["Payments", "Stages tied to milestones", "Full payment up front"],
  ["VAT", "Whether the total includes 5% VAT", "Unclear"],
];

const FAQS = [
  { q: "How do I find the best web development company in the UAE?", a: "Send the same written brief to three or four companies whose live work you like, then compare their quotes line by line: pages, design, content, Arabic, features, SEO setup, hosting, support, ownership, timeline, payments and VAT. The best quote is the clearest one that covers everything you need, not always the cheapest." },
  { q: "Why are website quotes in the UAE so different?", a: "Usually because they include different things. One may include Arabic, content writing and a year of support; another may leave all three out. Put the quotes side by side against the same list and most of the difference explains itself." },
  { q: "Should a website quote in the UAE include VAT?", a: "Ask. VAT in the UAE is 5%, and the Federal Tax Authority requires prices shown to consumers to include it. Between businesses a quote may be shown before VAT, so check whether the total is before or after VAT so you compare like with like." },
  { q: "What payment terms are normal for a website project?", a: "Staged payments are common: a deposit to start, then payments tied to milestones such as design approval and launch. Be careful with full payment up front, and make sure each stage has something you approve." },
];

const RELATED = [
  { label: "Web development company for UAE businesses", href: `${W}/web-development-company-uae`, note: "What we build for companies across the emirates." },
  { label: "Website development cost in Dubai and the UAE", href: "/blog/website-development-cost-dubai-uae", note: "Typical AED ranges by type of website." },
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
      ]}
      cta={{
        title: "Get a quote you can compare",
        text: "Our quotes cover every line in the table above, in AED, with the VAT position stated. Send your brief and we'll reply with questions first.",
        button: "Request a quote",
        href: `${W}/web-development-company-uae`,
        message: "Hi Ivoniz, I'm comparing web development companies in the UAE. Can you send a line-by-line quote for my website?",
      }}
    >
      <p>
        Every web development company in the UAE says it&apos;s the best. The quote is where you find out. A company that
        understands your project writes a quote that shows it: every page named, every feature listed, who does what,
        and what happens after launch. A company that doesn&apos;t sends you a total and a list of buzzwords.
      </p>
      <p>
        This guide shows how to get comparable quotes and read them line by line, so the best company for your project
        becomes obvious.
      </p>

      <h2 id="quote-tells">The quote tells you who&apos;s best</h2>
      <p>
        Portfolios and reviews tell you what a company did for someone else. The quote tells you what it plans to do for
        you. A clear quote also protects you: if a feature is written down, it&apos;s included; if it isn&apos;t, it will
        probably cost extra later.
      </p>

      <h2 id="brief">Send everyone the same brief</h2>
      <p>
        You can only compare quotes that answer the same question. Write a one-page brief and send exactly the same
        document to each company.
      </p>
      <Callout title="What the brief should say">
        <ul>
          <li>What your business does and who your customers are</li>
          <li>What visitors should do: call, WhatsApp, book, buy, request a price</li>
          <li>The pages you need, and which need Arabic</li>
          <li>Features: booking, store, catalogue, customer login, CRM link</li>
          <li>Who will supply text and photos</li>
          <li>Two or three websites you like, and why</li>
          <li>Your budget range and the date you&apos;d like to launch</li>
        </ul>
      </Callout>
      <p>
        Including a budget range doesn&apos;t mean you&apos;ll be charged the top of it. It lets each company tell you
        what&apos;s realistic, and what could wait for a second phase.
      </p>

      <h2 id="compare">The comparison table</h2>
      <p>
        Put the quotes side by side and check each one against these lines. The right-hand column shows the wording that
        should make you ask a follow-up question.
      </p>
      <ArticleTable
        caption="What a clear quote says on each line, and the vague wording to question."
        cols={["Line", "A clear quote says", "Ask about it if you see"]}
        rows={LINES}
      />

      <h2 id="gaps">Where cheap quotes cut corners</h2>
      <p>When one quote is much lower than the rest, it usually leaves out one of these:</p>
      <ul>
        <li><strong>Content.</strong> You end up writing every page yourself, or paying extra later.</li>
        <li><strong>Arabic.</strong> Translation only, with no design or layout check for right-to-left text.</li>
        <li><strong>Support.</strong> Nothing after launch, so the first problem becomes a new invoice.</li>
        <li><strong>Hosting.</strong> Cheap shared hosting in the agency&apos;s name, renewed at a higher price.</li>
        <li><strong>SEO setup.</strong> No redirects from your old site, so you lose the Google visibility you had.</li>
      </ul>
      <p>
        A low price can still be the right choice if it covers what you need. Just make sure you&apos;re comparing the
        same thing.
      </p>

      <h2 id="call">The follow-up call</h2>
      <p>
        Shortlist the two or three clearest quotes and have a short call with each. Ask who will build your site, how
        they handle Arabic, what happens if something breaks a month after launch, and when you get the logins. Our{" "}
        <Link href="/blog/web-development-company-dubai-reviews">guide to checking web company reviews</Link> adds the
        questions to ask a past client.
      </p>

      <h2 id="decide">Making the decision</h2>
      <p>Choose the company that:</p>
      <ol>
        <li>Wrote the clearest quote for your brief</li>
        <li>Has live work closest to your project</li>
        <li>Puts every account in your name</li>
        <li>Gave straight answers on the call, including about what it doesn&apos;t do</li>
      </ol>
      <p>
        Price comes after these, not before. If you&apos;d like a quote from us to compare, our{" "}
        <Link href={`${W}/web-development-company-uae`}>UAE web development page</Link> explains how we work with
        businesses across the emirates from Kozhikode, Kerala. We have no office in the UAE; calls are scheduled in
        Gulf working hours.
      </p>
    </ArticleLayout>
  );
}
