import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════════
   /blog/top-web-development-companies-dubai
   Owns: "top 10 web development companies in dubai", "top web design
   companies dubai", "web development company shortlist". Volumes unavailable
   (tool quota, Dec 2026). Owner's decision (28 Dec 2026): no list of named
   competitors; a 10-point scorecard so readers build their own top 10.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "top-web-development-companies-dubai";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "why-no-list", label: "Why we don't publish a list" },
  { id: "scorecard", label: "The 10-point scorecard" },
  { id: "points", label: "Each point explained" },
  { id: "use", label: "How to use the scorecard" },
  { id: "find", label: "Where to find companies to score" },
];

const SCORES = [
  ["1. Live work like yours", "No live links", "Live sites, but different from yours", "Several live sites close to your project"],
  ["2. Arabic done properly", "English only", "Arabic, but layout or translation issues", "Clean right-to-left sites, Arabic checked by a native speaker"],
  ["3. Written scope", "A single price", "Pages listed, features vague", "Pages, features, timeline and support all listed"],
  ["4. Who does the work", "Not clear", "Named team, you won't talk to them", "You speak to the people building your site"],
  ["5. Ownership", "Domain or hosting in their name", "Yours, but no logins at launch", "Everything in your name, logins handed over at launch"],
  ["6. Speed on mobile", "Slow or broken on a phone", "Fine, but heavy pages", "Fast and easy to use on a phone"],
  ["7. SEO basics", "Not mentioned, or rankings promised", "Mentioned in general terms", "Titles, redirects, sitemap, speed listed in the scope"],
  ["8. Lead capture", "Contact page only", "Form or WhatsApp button", "Forms, click-to-call and WhatsApp, with enquiries tracked"],
  ["9. Support after launch", "Not offered", "Offered, price unclear", "Clear support plan, response times and cost"],
  ["10. Client references", "None", "Reviews only", "A past client you can speak to"],
];

const FAQS = [
  { q: "What are the top 10 web development companies in Dubai?", a: "Any top 10 list is someone's opinion, and many are paid placements. A more useful top 10 is your own: shortlist companies whose live work you like, score each one on the same 10 points, and keep the ten with the highest scores." },
  { q: "How do I compare web development companies in Dubai?", a: "Send each company the same one-page brief, then score their replies on the same criteria: similar live work, Arabic, a written scope, who does the work, ownership of accounts, mobile speed, SEO basics, lead capture, support and references." },
  { q: "Are paid directory rankings reliable?", a: "Some directories rank companies partly by paid sponsorship, so a top position doesn't always mean the best work. Use directories to find names, then judge each company on its live websites and written scope." },
  { q: "How many companies should I shortlist?", a: "Score as many as you like from their websites, but only ask three to five for a quote. More than that takes a lot of your time and makes the replies harder to compare." },
];

const RELATED = [
  { label: "Best website development company in Dubai: pick the right type", href: "/blog/best-website-development-company-dubai", note: "Freelancer, studio, large agency or remote team." },
  { label: "Website development company reviews in Dubai", href: "/blog/web-development-company-dubai-reviews", note: "How to tell real reviews from fake ones." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      cta={{
        title: "Score us on the same 10 points",
        text: "Send us your brief and we'll answer every line of this scorecard in writing: live Gulf work, Arabic, scope, team, ownership, support and a client you can speak to.",
        button: "Send your brief",
        href: `${W}/website-development-company-dubai#quote`,
        message: "Hi Ivoniz, I'm comparing web development companies for my Dubai business. Can you answer the 10-point scorecard for my project?",
      }}
    >
      <p>
        Most &ldquo;top 10 web development companies in Dubai&rdquo; articles are written by one of the companies on the
        list, or by a directory that ranks members partly by what they pay. That doesn&apos;t make every company on
        those lists bad. It means the ranking can&apos;t tell you which of them is right for your project.
      </p>
      <p>
        So instead of another list, here is the scorecard we&apos;d use to build one. Score each company out of 20,
        keep the top ten, and you&apos;ll have a list that fits your business, which no published ranking can give you.
      </p>

      <h2 id="why-no-list">Why we don&apos;t publish a list</h2>
      <p>
        We build websites for UAE businesses ourselves, so any list we wrote would be a list of our competitors, judged by
        us. You shouldn&apos;t trust that, and you shouldn&apos;t trust other agencies&apos; lists for the same reason. A
        scorecard you fill in yourself, with evidence you can check, has no such problem.
      </p>

      <h2 id="scorecard">The 10-point scorecard</h2>
      <p>Give each company 0, 1 or 2 points on each line. The best possible score is 20.</p>
      <ArticleTable
        caption="Score each company 0, 1 or 2 on every line, using evidence you can check yourself."
        cols={["What to check", "0 points", "1 point", "2 points"]}
        rows={SCORES}
      />

      <h2 id="points">Each point explained</h2>
      <h3>1. Live work like yours</h3>
      <p>
        The strongest signal there is. Ask for links and open them. A company that has built three working online stores
        is a safer choice for your store than one with a beautiful portfolio of brochure sites.
      </p>
      <h3>2. Arabic done properly</h3>
      <p>
        Many UAE businesses need Arabic, and it&apos;s easy to get wrong: mirrored layouts that break, icons pointing the
        wrong way, machine translation. Open an Arabic page on your phone and ask who checked the text. Our{" "}
        <Link href="/blog/arabic-english-bilingual-website-guide">bilingual website guide</Link> covers what to look for.
      </p>
      <h3>3. A written scope</h3>
      <p>
        You can only compare quotes that list the same things. A single number without a page and feature list is worth
        zero points, however low it is.
      </p>
      <h3>4. Who does the work</h3>
      <p>
        Sales calls are often run by a senior person, and the work by someone else. Ask who will design and build your
        site, and whether you&apos;ll talk to them directly.
      </p>
      <h3>5. Ownership</h3>
      <p>
        The domain, hosting and website should be registered to your company, with the logins handed over at launch. Our
        guide on <Link href="/blog/who-owns-your-website-domain-hosting">who owns your website</Link> explains why this
        causes so many problems later.
      </p>
      <h3>6. Speed on mobile</h3>
      <p>
        Most of your visitors will arrive on a phone. Open the company&apos;s own website and two of its client sites on
        mobile data. If they&apos;re slow, yours will probably be slow too.
      </p>
      <h3>7. SEO basics</h3>
      <p>
        A properly built site launches with page titles, descriptions, redirects from old pages and a sitemap. Give zero
        points to anyone who promises first-page rankings: no one controls Google&apos;s results.
      </p>
      <h3>8. Lead capture</h3>
      <p>
        A business website should turn visits into enquiries: forms that reach you, click-to-call, a WhatsApp button,
        and a way to count how many enquiries came in. See{" "}
        <Link href="/blog/how-to-track-website-leads">how to track website leads</Link>.
      </p>
      <h3>9. Support after launch</h3>
      <p>
        Things break, plugins need updates, and you&apos;ll want changes. Ask what support costs per month or year, and
        how quickly they respond.
      </p>
      <h3>10. Client references</h3>
      <p>
        Reviews are helpful; a conversation is better. Ask to speak to one past client. Our guide to{" "}
        <Link href="/blog/web-development-company-dubai-reviews">reading web company reviews</Link> lists the questions
        to ask them.
      </p>

      <h2 id="use">How to use the scorecard</h2>
      <Callout title="Build your own top 10 in an afternoon">
        <ol>
          <li>Find 10 to 15 companies (see below) and score points 1, 2, 6 and 8 from their websites alone.</li>
          <li>Drop anyone under 4 out of 8 on those four points.</li>
          <li>Send the rest the same one-page brief: what the site must do, pages, languages, budget range.</li>
          <li>Score the remaining points from their replies and calls.</li>
          <li>Ask the top three for a reference, then decide.</li>
        </ol>
      </Callout>
      <p>
        A score of 16 or more usually means a company that will be easy to work with. Two companies with similar scores?
        Pick the one whose live work is closest to what you need.
      </p>

      <h2 id="find">Where to find companies to score</h2>
      <ul>
        <li><strong>Google Maps:</strong> search &ldquo;web development company&rdquo; near your area and read the reviews.</li>
        <li><strong>Directories:</strong> Clutch and GoodFirms list UAE agencies with project details.</li>
        <li><strong>Websites you like:</strong> scroll to the footer of a competitor&apos;s or supplier&apos;s site; many credit the developer.</li>
        <li><strong>Referrals:</strong> ask other business owners in your free zone or industry who built their site.</li>
      </ul>
      <p>
        If you&apos;d like to include us, our{" "}
        <Link href={`${W}/website-development-company-dubai`}>web design page for Dubai businesses</Link> has the evidence for
        most of these points, including links to the Gulf websites we&apos;ve built. We&apos;re a remote team in
        Kozhikode, Kerala, with no UAE office, and we&apos;ll answer the rest of the scorecard in writing.
      </p>
    </ArticleLayout>
  );
}
