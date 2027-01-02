import Link from "next/link";
import ArticleLayout, { Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════════
   /blog/web-development-company-dubai-reviews
   Owns: "website development company dubai reviews", "web design company
   dubai reviews", "how to check agency reviews". Volumes unavailable
   (Semrush/Ubersuggest quota, Dec 2026); chosen from the owner's keyword list.
   Commercial-investigation intent → feeds the Dubai service page.
   No invented reviews or ratings for Ivoniz or anyone else.
   ════════════════════════════════════════════════════════════════ */

const SLUG = "web-development-company-dubai-reviews";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "where", label: "Where the reviews are" },
  { id: "read", label: "How to read them" },
  { id: "fake", label: "Signs a review is not real" },
  { id: "beyond", label: "Checks better than reviews" },
  { id: "ask", label: "Questions for a past client" },
  { id: "ours", label: "Checking us" },
];

const FAQS = [
  { q: "Where can I find reviews of web development companies in Dubai?", a: "Start with the company's Google Business Profile, then look for it on Clutch, GoodFirms or similar directories, and on LinkedIn. Reviews on the company's own website are useful only when they name a real business you can look up." },
  { q: "Are 5-star reviews a good sign?", a: "Not on their own. A long run of short five-star reviews posted in the same few weeks is more suspicious than a 4.6 average with detailed reviews spread over years. Read what people say about deadlines, communication and support after launch." },
  { q: "How do I check if a web design company's portfolio is real?", a: "Ask for links to live websites, open them, and scroll to the footer: many sites credit the developer there. Then contact one of those businesses and ask how the project went." },
  { q: "What should I ask a past client of a web agency?", a: "Ask whether the project finished on time, whether the final price matched the quote, how problems after launch were handled, and whether they now hold all the logins to their domain, hosting and website." },
  { q: "Can I trust a web company with no reviews?", a: "A new or small company may have few reviews. In that case lean harder on live work you can open and a conversation with one of its clients. No reviews and no live links together is a reason to walk away." },
];

const RELATED = [
  { label: "How to choose a web design company in Dubai", href: "/blog/how-to-choose-web-design-company-dubai", note: "The 12 checks for the portfolio, the quote and the contract." },
  { label: "Website development for Dubai businesses", href: `${W}/website-development-company-dubai`, note: "Our Gulf work, with a link to every live site." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      sources={[
        ["Google Business Profile Help: Prohibited and restricted content (fake engagement)", "https://support.google.com/contributionpolicy/answer/7400114"],
      ]}
      cta={{
        title: "Check our work before you talk to us",
        text: "Every Gulf website we've built is linked on our Dubai page, so you can open them yourself. Then send us your brief and we'll reply with questions and a written quote in AED.",
        button: "See our Gulf work",
        href: `${W}/website-development-company-dubai`,
        message: "Hi Ivoniz, I was reading about agency reviews. Can you share live websites you've built for UAE businesses?",
      }}
    >
      <p>
        When you search for a website development company in Dubai, the reviews are usually the first thing you look at,
        and the least reliable. Star ratings can be bought, testimonials can be written by the agency, and a handful of
        happy clients tells you nothing about what happens when a project goes wrong. Reviews are still worth reading.
        You just need to read them the right way, and back them up with a few checks that can&apos;t be faked.
      </p>

      <h2 id="where">Where the reviews are</h2>
      <h3>Google Business Profile</h3>
      <p>
        Search the company&apos;s name and open its Google listing. This is where most UAE businesses leave reviews,
        because it is where they found the agency in the first place. Look at the total count, the dates, and whether
        the owner replies to criticism or only thanks people for five stars.
      </p>
      <h3>Directories such as Clutch and GoodFirms</h3>
      <p>
        These sites often ask reviewers for project details such as budget, timeline and what was built, and some
        interview the client. That makes a review harder to fake and far more useful: you can see whether the agency
        has done projects of your size.
      </p>
      <h3>LinkedIn and the agency&apos;s own website</h3>
      <p>
        Testimonials on an agency&apos;s website are chosen by the agency. Treat them as leads to follow up, not proof.
        A testimonial with a full name, a company and a link to that company&apos;s live website is worth something. One
        signed &ldquo;Ahmed, Dubai&rdquo; is not.
      </p>

      <h2 id="read">How to read them</h2>
      <ul>
        <li>
          <strong>Read the three-star reviews first.</strong> They are usually the most honest, and they tell you what
          goes wrong with this company when things go wrong.
        </li>
        <li>
          <strong>Look for your kind of project.</strong> Praise from a restaurant for its menu page says little about how
          the same team would handle your online store with delivery zones and VAT.
        </li>
        <li>
          <strong>Look for mentions of after launch.</strong> &ldquo;Great design&rdquo; is common. &ldquo;Fixed an issue
          the same day, six months later&rdquo; is rare and tells you much more.
        </li>
        <li>
          <strong>Check the dates.</strong> An agency with strong reviews from 2019 and nothing since may have changed its
          team completely.
        </li>
        <li>
          <strong>Read the owner&apos;s replies.</strong> How a company answers a bad review in public is a fair guide to
          how it will answer you in private.
        </li>
      </ul>

      <h2 id="fake">Signs a review is not real</h2>
      <p>Google doesn&apos;t allow paid or fake reviews, but plenty still get through. Be wary when you see:</p>
      <ul>
        <li>Many five-star reviews posted within a few days of each other, then nothing for months</li>
        <li>Very short reviews (&ldquo;Best company!&rdquo;) with no detail about the project</li>
        <li>Reviewer profiles with no photo, no other reviews, or reviews only for businesses in other countries</li>
        <li>The same phrases repeated across different reviewers</li>
        <li>A rating far higher than the company&apos;s age and size would suggest</li>
      </ul>
      <p>
        None of these proves anything on its own. Two or three together mean you should rely on the checks below
        instead.
      </p>

      <h2 id="beyond">Checks better than reviews</h2>
      <h3>Open the live websites</h3>
      <p>
        Ask for links, not screenshots, and open them on your phone. Do the pages load quickly? Does the WhatsApp button
        work? Does the Arabic version read properly from right to left? Many websites credit their developer in the
        footer, which is an easy way to confirm who actually built them.
      </p>
      <h3>Look for live work like yours</h3>
      <p>
        If you need a bilingual corporate site, ask for two. If you need a store, ask for a store that is taking orders
        today. An agency with no work close to yours may still do a good job, but you&apos;ll be its learning project.
      </p>
      <h3>Talk to one past client</h3>
      <p>
        This is the check that matters most, and the one most people skip. Any agency confident in its work can give
        you a client to speak to. If you get excuses instead of a name, you have your answer.
      </p>
      <h3>Get the scope in writing</h3>
      <p>
        A good review history doesn&apos;t replace a written scope: every page, every feature, the timeline, what support
        costs after launch, and who owns the domain and hosting. Our{" "}
        <Link href="/blog/how-to-choose-web-design-company-dubai">guide to choosing a web design company in Dubai</Link>{" "}
        lists what the quote should include.
      </p>

      <h2 id="ask">Questions for a past client</h2>
      <Callout title="Five questions, five minutes">
        <ul>
          <li>Did the project finish roughly when they said it would?</li>
          <li>Did the final bill match the quote? If not, why?</li>
          <li>What happened the first time something broke after launch?</li>
          <li>Do you have every login: domain, hosting and website admin?</li>
          <li>Would you hire them again for your next project?</li>
        </ul>
      </Callout>
      <p>
        The last question is the one to listen to carefully. A pause before &ldquo;yes&rdquo; tells you more than a page of
        five-star reviews.
      </p>

      <h2 id="ours">Checking us</h2>
      <p>
        We&apos;re a web development team in Kozhikode, Kerala, working with UAE businesses remotely, without an office
        in Dubai. You can find our Google reviews by searching &ldquo;Ivoniz LLP&rdquo;, and our{" "}
        <Link href="/clients">clients page</Link> has video reviews from clients who agreed to be filmed.
      </p>
      <p>
        More useful than either: our{" "}
        <Link href={`${W}/website-development-company-dubai`}>web design page for Dubai businesses</Link> links to every
        Gulf website we&apos;ve built, so you can open them and judge the work yourself. If you&apos;d like to speak to one
        of our clients before you decide, ask us. Where a client is happy to take a call, we&apos;ll put you in touch.
      </p>
    </ArticleLayout>
  );
}
