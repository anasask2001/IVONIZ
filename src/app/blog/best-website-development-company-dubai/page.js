import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";
import { WP_DUBAI_RANGE, WP_PACKAGES, CATALOGUE_PACKAGES, WOO_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /blog/best-website-development-company-dubai
   Owns: "best website development company in dubai", "best web design company
   in dubai", "freelancer vs agency dubai". Volumes unavailable (tool quota,
   Dec 2026).
   30 Dec 2026: expanded into a buyer's guide after comparing dotcod.in
   (ranks #3; a service-style page with services, process, industries, FAQ).
   This page covers the same buyer questions with more depth and honesty:
   services, industries, process, AED ranges, Gulf work.
   AED figures only from costs.js (market ranges). No "we're the best" claims.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "best-website-development-company-dubai";
export const metadata = postMetadata(SLUG);

const W = "/website-development";
const E = `${W}/ecommerce-website-development`;

const TOC = [
  { id: "no-single-best", label: "There is no single best" },
  { id: "services", label: "What a good company should offer" },
  { id: "types", label: "Four kinds of web company" },
  { id: "match", label: "Which one fits your project" },
  { id: "industries", label: "What your industry needs" },
  { id: "process", label: "How a good company runs the project" },
  { id: "budget", label: "What your budget buys" },
  { id: "signs", label: "Signs you've found a good one" },
  { id: "ivoniz", label: "Where Ivoniz fits" },
  { id: "next", label: "A simple way to decide" },
];

const SERVICES = [
  ["Business websites", "Clear pages for each service, WhatsApp and call buttons, fast on mobile", <Link key="b" href={`${W}/website-development-company-dubai`}>Dubai websites</Link>],
  ["Online stores", "Payments that work in the UAE, delivery zones, VAT-inclusive prices", <Link key="e" href={`${E}/ecommerce-website-development-dubai`}>Ecommerce in Dubai</Link>],
  ["Shopify stores", "Theme setup, UAE payment and shipping apps, products imported properly", <Link key="s" href={`${E}/shopify-store-development-uae`}>Shopify for the UAE</Link>],
  ["Arabic and bilingual sites", "Right-to-left layouts designed properly, Arabic text checked by a native speaker", <Link key="a" href={`${W}/arabic-website-development`}>Arabic websites</Link>],
  ["Product catalogues", "Products and specs with enquiry buttons instead of checkout, for B2B and trading firms", <Link key="c" href={`${W}/catalogue-website-development`}>Catalogue websites</Link>],
  ["Web apps and portals", "Customer logins, bookings, dealer ordering and internal tools", <Link key="p" href={`${W}/web-application-development-dubai`}>Web apps in Dubai</Link>],
  ["Redesigns", "A new design without losing the Google visibility the old site had", <Link key="r" href={`${W}/website-redesign`}>Website redesign</Link>],
  ["Maintenance", "Updates, backups, security and small changes after launch", <Link key="m" href={`${W}/website-maintenance-services`}>Maintenance</Link>],
];

const INDUSTRIES = [
  ["Real estate and brokerages", "Listing search, off-plan project pages, Arabic, WhatsApp on every listing", <Link key="re" href={`${W}/real-estate-website-development`}>Real estate websites</Link>],
  ["Clinics and healthcare", "Doctor profiles, departments, appointment requests, clear licence details", <Link key="h" href={`${W}/hospital-website-development`}>Hospital and clinic websites</Link>],
  ["Trading and distribution", "Product catalogues, company profile download, enquiry forms for buyers", <Link key="t" href={`${W}/catalogue-website-development`}>Catalogue websites</Link>],
  ["Consulting and business services", "Service pages that explain the process, trust signals, a short enquiry form", <Link key="cs" href="/blog/trustworthy-website-uae">Trustworthy UAE websites</Link>],
  ["Retail and ecommerce", "A store that handles payments, delivery and returns, and is easy to update", <Link key="ec" href="/blog/best-ecommerce-platform-uae">Choosing a UAE store platform</Link>],
];

const FAQS = [
  { q: "Which is the best website development company in Dubai?", a: "The best one is the one that has already built live websites like yours, gives you a written scope and puts every account in your name. A large agency is best for some projects and a small team or freelancer for others, so decide what kind of provider fits before comparing names." },
  { q: "Is a freelancer or an agency better for a Dubai business website?", a: "A freelancer can be a good, low-cost choice for a simple site if they are reliable and you can reach them after launch. An agency costs more but brings design, development, content and support together, which matters for bilingual sites, online stores and anything you'll update often." },
  { q: "How much does a good website cost in Dubai?", a: `As a market range, a bilingual business website on WordPress is around ${WP_DUBAI_RANGE}, and a starter online store is around ${WOO_PACKAGES[0].aed}. The final price depends on the number of pages, languages, features and who writes the content.` },
  { q: "How long does it take to develop a website in Dubai?", a: `As a guide, a starter business site takes ${WP_PACKAGES[0].time}, a corporate website ${WP_PACKAGES[1].time}, and a site with a custom design, Arabic or advanced features ${WP_PACKAGES[2].time}. Content and approvals usually take longer than the build.` },
  { q: "Should a website development company provide maintenance after launch?", a: "Yes, or at least offer it. Websites need updates, backups and security fixes. Ask what's included after launch, for how long, and what monthly maintenance costs before you sign." },
  { q: "Can a web development company redesign my existing website?", a: "Yes. A good redesign keeps the pages and addresses that already bring visitors from Google, or redirects them properly, so you don't lose the visibility you've built." },
  { q: "Will a new website be found on Google?", a: "A well-built site gives Google what it needs: clear titles, fast mobile pages, a sitemap and proper redirects. Ranking also depends on your content, reviews and links, so be wary of any company that guarantees first-page results." },
  { q: "Do I need a web company based in Dubai?", a: "Only if you want face-to-face meetings or need someone on site. A remote team can build the same website if it has live Gulf work you can open, takes calls in UAE hours and registers the domain and hosting in your name." },
];

const RELATED = [
  { label: "How to choose a web design company in Dubai", href: "/blog/how-to-choose-web-design-company-dubai", note: "12 checks for the portfolio, quote and contract." },
  { label: "Website development cost in Dubai", href: "/blog/website-development-cost-dubai-uae", note: "AED ranges for each type of website." },
  { label: "Top 10 web development companies in Dubai: a scorecard", href: "/blog/top-web-development-companies-dubai", note: "Score any company on ten points." },
];

const GULF = [
  ["gaming-qatar", "Gaming Qatar", "Shopify store for consoles and gaming accessories, Qatar"],
  ["elnyca-solutions", "Elnyca Solutions General Trading", "General trading company website, UAE"],
  ["capitalcore", "CapitalCore", "Business consulting website, UAE"],
  ["docview-business-services", "Docview Business Services", "Business services website, UAE"],
  ["sky-pure-water", "Sky Pure Water", "Water trading company website, UAE"],
  ["technical-trade-co", "Technical Trade Co.", "Engineering and IT supplier website, Saudi Arabia"],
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
      <p>
        This guide covers what a good Dubai web company should offer, the four kinds of provider and which fits your
        project, what each industry needs, how a good project runs, what it costs in AED, and how to decide.
      </p>

      <h2 id="no-single-best">There is no single best</h2>
      <p>
        &ldquo;Best&rdquo; means different things depending on the project. For a startup it might mean fast and
        affordable. For a trading company it might mean a catalogue its sales team can update. For a brand selling online
        it means a store that keeps taking orders at 2 a.m. on a sale weekend. A company that is brilliant at one of
        these can be the wrong choice for another.
      </p>

      <h2 id="services">What a good company should offer</h2>
      <p>
        You may only need one of these today, but it helps to know whether a company can grow with you. Here is what
        good work looks like for each service, so you can ask the right questions.
      </p>
      <ArticleTable
        caption="Website development services, and what good work looks like for each."
        cols={["Service", "What good looks like", "More detail"]}
        rows={SERVICES}
      />
      <p>
        Every one of these should come with the basics built in: fast pages on mobile, clear page titles for Google,
        WhatsApp and call buttons, and the domain, hosting and logins in your company&apos;s name.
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

      <h2 id="industries">What your industry needs</h2>
      <p>
        The best company for your website has built for businesses like yours. Ask to see live sites in your industry,
        and check they cover what your customers look for.
      </p>
      <ArticleTable
        caption="What Dubai websites in common industries need to do."
        cols={["Industry", "What the website must do", "More detail"]}
        rows={INDUSTRIES}
      />

      <h2 id="process">How a good company runs the project</h2>
      <p>The steps are similar everywhere. What differs is how clearly each one is agreed with you.</p>
      <ol>
        <li><strong>Discovery:</strong> questions about your business, customers and what the site must do.</li>
        <li><strong>Written scope and quote:</strong> pages, languages, features, timeline and payment stages.</li>
        <li><strong>Structure:</strong> a sitemap and the content each page needs, agreed before design.</li>
        <li><strong>Design:</strong> mobile and desktop designs you review and approve.</li>
        <li><strong>Build and content:</strong> pages built, Arabic added, forms, WhatsApp and tracking tested.</li>
        <li><strong>Launch and handover:</strong> domain and logins handed over, Google set up, your team shown how to update the site.</li>
      </ol>
      <p>
        Our guide to <Link href="/blog/website-design-dubai-process">the website design process in Dubai</Link> covers
        each stage, how long it takes and what you&apos;ll need to provide.
      </p>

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
        <Link href="/blog/website-development-cost-dubai-uae">Dubai website cost guide</Link> breaks the ranges down, and
        our guide to <Link href="/blog/best-web-development-company-uae">comparing website quotes</Link> shows how to
        read them line by line.
      </p>

      <h2 id="signs">Signs you&apos;ve found a good one</h2>
      <ul>
        <li>They ask about your customers and what the site must do before they talk about design.</li>
        <li>They show live websites close to yours, and you can open them.</li>
        <li>The quote lists pages, features, timeline and support, not just a total.</li>
        <li>They tell you what they <em>don&apos;t</em> do, or what should wait for a second phase.</li>
        <li>Domain, hosting and admin logins go in your name, in writing.</li>
        <li>They don&apos;t promise first-page Google rankings.</li>
        <li>Past clients will talk to you. See our guide to <Link href="/blog/web-development-company-dubai-reviews">checking web company reviews</Link>.</li>
      </ul>
      <p>
        Our <Link href="/blog/how-to-choose-web-design-company-dubai">12 checks for choosing a web design company</Link>{" "}
        go through each of these in detail.
      </p>

      <h2 id="ivoniz">Where Ivoniz fits</h2>
      <p>
        We&apos;re a remote team in Kozhikode, Kerala, India. We have no office in Dubai: projects run on WhatsApp and
        video calls in Gulf working hours, and you review the site on a private link as it&apos;s built. We&apos;re a
        good fit for business websites, bilingual English and Arabic sites, catalogues and online stores. If you need
        someone in the room every week, a Dubai-based agency will suit you better.
      </p>
      <p>Gulf websites we&apos;ve built, which you can open and check:</p>
      <ul>
        {GULF.map(([slug, name, what]) => (
          <li key={slug}>
            <Link href={`/works/${slug}`}>{name}</Link>: {what}
          </li>
        ))}
      </ul>
      <p>
        You can also watch <Link href="/clients">video reviews from our clients</Link>, and see how we work with UAE
        businesses on our <Link href={`${W}/website-development-company-dubai`}>web design page for Dubai businesses</Link>.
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
        even if it isn&apos;t the cheapest. Not sure what to put in the brief? Our guide to{" "}
        <Link href="/blog/web-development-company-dubai-contact">contacting a web company</Link> has a message you can
        copy.
      </p>
    </ArticleLayout>
  );
}
