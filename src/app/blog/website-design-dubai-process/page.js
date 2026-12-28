import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";
import { WP_PACKAGES } from "@/components/ecommerce/costs";

/* ════════════════════════════════════════════════════════════════
   /blog/website-design-dubai-process
   Owns: "website design dubai", "website design process", "how long does
   website design take dubai". Volumes unavailable (tool quota, Dec 2026).
   The head term "website design dubai" is commercial and belongs to the Dubai
   service page; this post takes the informational angle (the process) and
   links there. Timelines from costs.js WP_PACKAGES (market ranges).
   ════════════════════════════════════════════════════════════════ */

const SLUG = "website-design-dubai-process";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "timeline", label: "How long it takes" },
  { id: "brief", label: "Stage 1: Brief and scope" },
  { id: "content", label: "Stage 2: Content and structure" },
  { id: "design", label: "Stage 3: Design" },
  { id: "build", label: "Stage 4: Build" },
  { id: "launch", label: "Stage 5: Test and launch" },
  { id: "after", label: "After launch" },
  { id: "your-part", label: "What you need to provide" },
];

const FAQS = [
  { q: "How long does website design take in Dubai?", a: `As a typical range, a small business website takes ${WP_PACKAGES[0].time}, a larger corporate site ${WP_PACKAGES[1].time}, and a custom or bilingual site with integrations ${WP_PACKAGES[2].time}. Content and approvals cause most delays, not the design or code.` },
  { q: "What is the website design process?", a: "Brief and scope, then content and page structure, then design of the key pages, then development, then testing and launch. Each stage should end with something you approve before the next one starts." },
  { q: "Do I need to write the content for my website?", a: "Someone has to. Agree in the quote whether you supply the text and photos, or whether the agency writes, translates and sources them. Content that arrives late is the most common reason a website launches late." },
  { q: "Should the Arabic version be designed separately?", a: "It should be designed and checked, not just translated. Arabic reads right to left, so menus, icons and layouts mirror, and headings often need different spacing. Ask to see the key Arabic pages in the design stage." },
  { q: "What happens after my website launches?", a: "Someone needs to update the software, keep backups, renew the domain and hosting, and make small changes. Agree a support plan and its cost before launch so nothing is left unowned." },
];

const RELATED = [
  { label: "Website design and development for Dubai businesses", href: `${W}/website-development-company-dubai`, note: "Our process for UAE clients, in Gulf time." },
  { label: "English and Arabic websites", href: "/blog/arabic-english-bilingual-website-guide", note: "What a bilingual site needs to work properly." },
];

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      cta={{
        title: "Start with a brief, not a contract",
        text: "Send us what your website has to do. We'll reply with questions, a page list and a written quote in AED with a timeline for each stage.",
        button: "Plan my website",
        href: `${W}/website-development-company-dubai#quote`,
        message: "Hi Ivoniz, I'd like to plan a new website for my Dubai business. Can we discuss the scope and timeline?",
      }}
    >
      <p>
        Most people hiring for website design in Dubai have one question they don&apos;t always ask: what actually
        happens between paying the deposit and seeing the site live? Knowing the stages helps you compare agencies,
        spot a vague quote, and, most importantly, avoid the delays that come from your side of the table.
      </p>
      <p>Here is how a well-run website design project usually goes, and what you&apos;ll be asked for at each stage.</p>

      <h2 id="timeline">How long it takes</h2>
      <ArticleTable
        caption="Typical market timelines. Your project may be shorter or longer depending on scope and approvals."
        cols={["Type of website", "Typical timeline"]}
        rows={[
          [`${WP_PACKAGES[0].label} (${WP_PACKAGES[0].note})`, WP_PACKAGES[0].time],
          [`${WP_PACKAGES[1].label} (${WP_PACKAGES[1].note})`, WP_PACKAGES[1].time],
          [`${WP_PACKAGES[2].label}`, WP_PACKAGES[2].time],
        ]}
      />
      <p>
        These assume content and feedback arrive on time. In our experience the design and build rarely cause the delay.
        Waiting for text, photos and approvals does.
      </p>

      <h2 id="brief">Stage 1: Brief and scope</h2>
      <p>
        A good agency starts with questions, not a design. Who are your customers? What should they do on the site:
        call, send a WhatsApp, book, buy? Which pages, and in which languages? What do you like and dislike about
        competitors&apos; sites?
      </p>
      <p>
        <strong>You approve:</strong> a written scope with every page, feature, timeline and price. If something
        isn&apos;t in the scope, assume it isn&apos;t included.
      </p>

      <h2 id="content">Stage 2: Content and structure</h2>
      <p>
        Before anything is designed, the pages need a structure: what goes on the homepage, how services are grouped,
        what each page should make the visitor do next. This is also when content is written or collected. If the agency
        is writing it, expect a few rounds of questions about your business.
      </p>
      <p>
        <strong>You approve:</strong> the sitemap (the list of pages) and, ideally, the text for the main pages. Designing
        around real text gives a much better result than filling a design with placeholder words.
      </p>

      <h2 id="design">Stage 3: Design</h2>
      <p>
        The designer creates the key pages first, usually the homepage, one service or product page and the contact page,
        on desktop and mobile. For a bilingual site, ask to see the Arabic versions of these too. Once these are right,
        the remaining pages follow the same style.
      </p>
      <p>
        <strong>You approve:</strong> the key page designs. Give all your feedback in one list per round rather than in
        many separate messages; it&apos;s faster and nothing gets missed. Most quotes include two or three revision rounds.
      </p>

      <h2 id="build">Stage 4: Build</h2>
      <p>
        The approved design is turned into a working website: pages, forms, WhatsApp button, any booking, catalogue or
        store features, the admin area your team will use, and the SEO basics such as page titles and descriptions. You
        should get a private preview link to follow progress.
      </p>
      <p>
        <strong>You approve:</strong> the finished site on the preview link. Check it on your own phone, fill in every
        form, and make sure the enquiries reach the right person.
      </p>

      <h2 id="launch">Stage 5: Test and launch</h2>
      <p>
        Before going live the team should test on different phones and browsers, check speed, set up redirects from any
        old pages so you don&apos;t lose Google visibility, connect Google Search Console and analytics, and make sure the
        domain, hosting and email are set up correctly.
      </p>
      <Callout title="Launch-day checklist">
        <ul>
          <li>Every form sends an enquiry to the right inbox or WhatsApp number</li>
          <li>Old page addresses redirect to the new ones</li>
          <li>The site has HTTPS and loads quickly on mobile data</li>
          <li>Google Search Console and analytics are connected</li>
          <li>You have every login: domain, hosting, website admin</li>
        </ul>
      </Callout>

      <h2 id="after">After launch</h2>
      <p>
        A website isn&apos;t finished at launch. Software needs updates, backups need checking, the domain and hosting need
        renewing, and you&apos;ll want changes as your business grows. Agree a support plan before launch, with a clear
        monthly or yearly cost. Our <Link href="/blog/website-maintenance-cost">website maintenance guide</Link> explains
        what that should cover.
      </p>

      <h2 id="your-part">What you need to provide</h2>
      <ul>
        <li>Your logo in good quality, and brand colours if you have them</li>
        <li>Text for the main pages, or time for interviews if the agency is writing it</li>
        <li>Photos of your team, premises or products (stock photos work for some pages, not all)</li>
        <li>Trade licence details, address and contact numbers for the footer and contact page</li>
        <li>One person who can approve each stage, so feedback isn&apos;t split between several people</li>
        <li>Access to your current domain and hosting, if you already have a website</li>
      </ul>
      <p>
        Have these ready and most website design projects in Dubai finish on schedule. If you&apos;d like a timeline for
        your own site, our <Link href={`${W}/website-development-company-dubai`}>Dubai website development page</Link>{" "}
        explains how we run projects for UAE businesses from Kozhikode, Kerala, in Gulf working hours.
      </p>
    </ArticleLayout>
  );
}
