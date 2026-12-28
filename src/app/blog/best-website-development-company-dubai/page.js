import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";
import { WP_DUBAI_RANGE, CATALOGUE_PACKAGES, WOO_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /blog/best-website-development-company-dubai
   Owns: "best website development company dubai", "best web design company
   in dubai", "freelancer vs agency dubai". Volumes unavailable (tool quota,
   Dec 2026). Angle: "best" depends on the type of provider that fits the
   project; does not repeat the 12 checks in how-to-choose-web-design-company-dubai.
   AED figures only from costs.js (market ranges). No "we're the best" claims.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "best-website-development-company-dubai";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "no-single-best", label: "There is no single best" },
  { id: "types", label: "Four kinds of web company" },
  { id: "match", label: "Which one fits your project" },
  { id: "budget", label: "What your budget buys" },
  { id: "signs", label: "Signs you've found a good one" },
  { id: "next", label: "A simple way to decide" },
];

const FAQS = [
  { q: "Which is the best website development company in Dubai?", a: "The best one is the one that has already built live websites like yours, gives you a written scope and puts every account in your name. A large agency is best for some projects and a small team or freelancer for others, so decide what kind of provider fits before comparing names." },
  { q: "Is a freelancer or an agency better for a Dubai business website?", a: "A freelancer can be a good, low-cost choice for a simple site if they are reliable and you can reach them after launch. An agency costs more but brings design, development, content and support together, which matters for bilingual sites, online stores and anything you'll update often." },
  { q: "How much does a good website cost in Dubai?", a: `As a market range, a bilingual business website on WordPress is around ${WP_DUBAI_RANGE}, and a starter online store is around ${WOO_PACKAGES[0].aed}. The final price depends on the number of pages, languages, features and who writes the content.` },
  { q: "Do I need a web company based in Dubai?", a: "Only if you want face-to-face meetings or need someone on site. A remote team can build the same website if it has live Gulf work you can open, takes calls in UAE hours and registers the domain and hosting in your name." },
];

const RELATED = [
  { label: "How to choose a web design company in Dubai", href: "/blog/how-to-choose-web-design-company-dubai", note: "12 checks for the portfolio, quote and contract." },
  { label: "Website development cost in Dubai", href: "/blog/website-development-cost-dubai-uae", note: "AED ranges for each type of website." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      cta={{
        title: "Tell us what you need, get a straight answer",
        text: "Send a short brief. If we're the right fit we'll send a written scope and quote in AED; if a local agency or a freelancer would suit you better, we'll say so.",
        button: "Get a quote in AED",
        href: `${W}/website-development-company-dubai#quote`,
        message: "Hi Ivoniz, I'm looking for a website development company for my Dubai business. Can I share my requirements?",
      }}
    >
      <p>
        Search for the best website development company in Dubai and you&apos;ll get lists, ads and a lot of agencies
        calling themselves the best. None of that answers the question you actually have: which company is best for
        <em> your</em> website, at <em>your</em> budget. A clinic that needs a five-page bilingual site and a retailer
        launching a store with 2,000 products should not hire the same kind of company.
      </p>
      <p>So before you compare names, work out which kind of provider you need. That narrows the field quickly.</p>

      <h2 id="no-single-best">There is no single best</h2>
      <p>
        &ldquo;Best&rdquo; means different things depending on the project. For a startup it might mean fast and
        affordable. For a trading company it might mean a catalogue its sales team can update. For a brand selling online
        it means a store that keeps taking orders at 2 a.m. on a sale weekend. A company that is brilliant at one of
        these can be the wrong choice for another.
      </p>

      <h2 id="types">Four kinds of web company</h2>
      <ArticleTable
        caption="How the four kinds of provider usually compare. Individual companies vary."
        cols={["Provider", "Good at", "Watch out for"]}
        rows={[
          ["Freelancer", "Simple sites, quick changes, low cost", "One person: holidays, illness or a new full-time job can leave you stuck"],
          ["Small studio (2–15 people)", "Business sites, catalogues, smaller stores; you talk to the people doing the work", "Limited capacity for very large or complex builds"],
          ["Large Dubai agency", "Big brands, campaigns, complex projects with many stakeholders", "Higher prices, and your project may be run by a junior team"],
          ["Remote team (for example, in India)", "The same work as a studio at a lower cost, often with longer support", "Time zone, and whether they really have Gulf experience"],
        ]}
      />
      <h3>Freelancers</h3>
      <p>
        A good freelancer is fast and flexible, and often the cheapest option. The risk isn&apos;t skill, it&apos;s
        continuity. Ask what happens if they&apos;re unavailable for a month, and make sure the domain and hosting are in
        your name from day one.
      </p>
      <h3>Small studios</h3>
      <p>
        Most UAE business websites fall in this range. You usually speak to the designer and developer directly, which
        means fewer misunderstandings. Ask how many projects they run at once so yours doesn&apos;t sit in a queue.
      </p>
      <h3>Large agencies</h3>
      <p>
        Worth it when the website is part of a bigger brand or marketing programme, or when you need many specialists at
        once. If you hire one for a small site, you&apos;re paying for an account team you may not need.
      </p>
      <h3>Remote teams</h3>
      <p>
        India is 1.5 hours ahead of the UAE, so a team there works almost the same hours as you. The questions to ask are
        practical: can they show live Gulf websites, do they build Arabic layouts properly, and will they take a call at
        short notice when something breaks? We&apos;re one of these teams, so read this section with that in mind.
      </p>

      <h2 id="match">Which one fits your project</h2>
      <ArticleTable
        caption="A starting point, not a rule."
        cols={["Your project", "Usually the best fit"]}
        rows={[
          ["A simple one-language site you rarely update", "Freelancer or small studio"],
          ["Bilingual English + Arabic business website", "Small studio or remote team with Arabic sites to show"],
          ["Product catalogue with enquiry and WhatsApp", "Small studio or remote team"],
          ["Online store with payments, delivery zones and VAT", "Studio or remote team with live UAE stores"],
          ["Portal, booking system or custom web app", "Studio or agency with a development team, not just designers"],
          ["Website plus a large campaign launch", "Large agency, or a studio working with your marketing agency"],
        ]}
      />

      <h2 id="budget">What your budget buys</h2>
      <p>
        These are typical market ranges in the UAE, not our prices. They help you see whether a quote is in the normal
        range for the work.
      </p>
      <ArticleTable
        caption="Typical market ranges in AED. Not a quote."
        cols={["Type of website", "Typical cost (AED)"]}
        rows={[
          ["Business website, English + Arabic (WordPress)", WP_DUBAI_RANGE],
          [`Catalogue site, ${CATALOGUE_PACKAGES[0].label.toLowerCase()}`, CATALOGUE_PACKAGES[0].aed],
          [`WooCommerce store, ${WOO_PACKAGES[0].label.toLowerCase()}`, WOO_PACKAGES[0].aed],
          [`WooCommerce store, ${WOO_PACKAGES[1].label.toLowerCase()}`, WOO_PACKAGES[1].aed],
        ]}
      />
      <p>
        A quote far below these ranges usually leaves something out, often Arabic, content or support. One far above may
        be fair for a large agency, but ask what the extra pays for. Our{" "}
        <Link href="/blog/website-development-cost-dubai-uae">Dubai website cost guide</Link> breaks the ranges down.
      </p>

      <h2 id="signs">Signs you&apos;ve found a good one</h2>
      <ul>
        <li>They ask about your customers and what the site must do before they talk about design.</li>
        <li>They show live websites close to yours, and you can open them.</li>
        <li>The quote lists pages, features, timeline and support, not just a total.</li>
        <li>They tell you what they <em>don&apos;t</em> do, or what should wait for a second phase.</li>
        <li>Domain, hosting and admin logins go in your name, in writing.</li>
        <li>They don&apos;t promise first-page Google rankings.</li>
      </ul>
      <p>
        Our <Link href="/blog/how-to-choose-web-design-company-dubai">12 checks for choosing a web design company</Link>{" "}
        go through each of these in detail.
      </p>

      <h2 id="next">A simple way to decide</h2>
      <Callout title="Three steps">
        <ol>
          <li>Pick the type of provider from the table above.</li>
          <li>Shortlist three companies of that type whose live work you like.</li>
          <li>Send all three the same one-page brief and compare the written scopes side by side.</li>
        </ol>
      </Callout>
      <p>
        The company that understood your brief best, with live work closest to yours, is usually the right choice,
        even if it isn&apos;t the cheapest. If you&apos;d like us to be one of the three, our{" "}
        <Link href={`${W}/website-development-company-dubai`}>Dubai website development page</Link> explains how we work
        with UAE businesses from Kozhikode, Kerala, and links to our Gulf websites.
      </p>
    </ArticleLayout>
  );
}
