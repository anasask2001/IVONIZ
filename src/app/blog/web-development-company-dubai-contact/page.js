import Link from "next/link";
import ArticleLayout, { ArticleTable, Callout } from "@/components/blog/ArticleLayout";
import { postMetadata } from "@/lib/blog";

/* ════════════════════════════════════════════════════════════════
   /blog/web-development-company-dubai-contact
   Owns: "website development company dubai contact number",
   "web design company dubai whatsapp", "what to ask a web company".
   Volumes unavailable (tool quota, Dec 2026).
   Angle: what to have ready before you call or WhatsApp a web company,
   a copy-paste message, and our own contact details (no UAE office).
   ════════════════════════════════════════════════════════════════ */

const SLUG = "web-development-company-dubai-contact";
export const metadata = postMetadata(SLUG);

const W = "/website-development";

const TOC = [
  { id: "before", label: "Before you call" },
  { id: "message", label: "A message you can copy" },
  { id: "first-call", label: "What the first call should cover" },
  { id: "replies", label: "Reading the replies" },
  { id: "contact-us", label: "How to contact Ivoniz" },
];

const READY = [
  ["What your business does", "One or two sentences", "So they can judge if they've built something similar"],
  ["What the site must do", "Calls, WhatsApp, bookings, sales, quotes", "This decides the features and the price"],
  ["Pages and languages", "A rough list; English, Arabic or both", "Arabic changes the design and timeline"],
  ["Content", "Do you have text and photos?", "Writing and photography cost extra"],
  ["Examples", "Two or three websites you like", "Faster than describing a style"],
  ["Budget and date", "A range, and when you need it live", "So the reply is realistic"],
];

const FAQS = [
  { q: "Is it better to call or WhatsApp a web development company in Dubai?", a: "WhatsApp is often quicker for a first contact: you can send your brief, examples and budget in one message and get a written reply to compare. Book a call once you've shortlisted two or three companies." },
  { q: "What should I say when I contact a web design company?", a: "Say what your business does, what the website must do, which pages and languages you need, whether you have content, two or three sites you like, your budget range and your launch date. A ready-to-copy message is in this guide." },
  { q: "How quickly should a web company reply?", a: "Within a working day is reasonable. A good first reply asks questions about your business before quoting a fixed price; a price with no questions usually means a template." },
  { q: "What is Ivoniz's contact number?", a: "Call or WhatsApp +91 96457 60023, or email info@ivoniz.com. Our team is in Kozhikode, Kerala, India, which is 1 hour 30 minutes ahead of the UAE. We have no office in the UAE; calls are scheduled in Gulf working hours." },
];

const RELATED = [
  { label: "Website development company in Dubai", href: `${W}/website-development-company-dubai`, note: "What we build for Dubai businesses, and how to get a quote." },
  { label: "How to choose a web design company in Dubai", href: "/blog/how-to-choose-web-design-company-dubai", note: "Twelve checks before you sign." },
];

const MESSAGE = `Hi, I'm looking for a website for my business.

Business: [what you do, in one line]
Location: [Dubai / other emirate]
The website should: [get calls / WhatsApp enquiries / bookings / online sales]
Pages: [Home, About, Services, Contact, ...]
Languages: [English / English and Arabic]
Content: [I have text and photos / I need help with content]
Sites I like: [link 1, link 2]
Budget: [AED range]
Launch by: [date]

Could you tell me how you'd approach this and what you'd need from me?`;

export default function Page() {
  return (
    <ArticleLayout
      slug={SLUG}
      toc={TOC}
      faqs={FAQS}
      related={RELATED}
      cta={{
        title: "Send us your brief on WhatsApp",
        text: "Paste the message from this guide, fill in the brackets, and we'll reply with questions and a clear next step.",
        button: "WhatsApp Ivoniz",
        href: `${W}/website-development-company-dubai#quote`,
        message: "Hi Ivoniz, I'm looking for a website for my business in Dubai. Here's my brief:",
      }}
    >
      <p>
        If you searched for a web development company&apos;s contact number in Dubai, you&apos;re probably ready to talk
        to someone. Before you call, take five minutes to get a few answers ready. You&apos;ll get a more useful reply,
        a more accurate price, and an easier way to compare companies.
      </p>

      <h2 id="before">Before you call</h2>
      <p>You don&apos;t need a full specification. These six things are enough for a useful first conversation:</p>
      <ArticleTable
        caption="What to have ready before contacting a web development company."
        cols={["Have ready", "How much detail", "Why it matters"]}
        rows={READY}
      />
      <p>
        Not sure about the budget? Our <Link href="/blog/website-development-cost-dubai-uae">Dubai website cost guide</Link>{" "}
        gives typical AED ranges by type of website.
      </p>

      <h2 id="message">A message you can copy</h2>
      <p>
        Send the same message to every company you&apos;re considering, on WhatsApp or by email. Fill in the brackets
        and delete anything that doesn&apos;t apply.
      </p>
      <pre className="whitespace-pre-wrap rounded-2xl border border-black/10 bg-black/[0.03] p-5 text-sm leading-relaxed">
        {MESSAGE}
      </pre>
      <p>
        Because everyone gets the same brief, the replies are easy to compare. Our guide to{" "}
        <Link href="/blog/best-web-development-company-uae">comparing website quotes</Link> shows what to look for
        line by line.
      </p>

      <h2 id="first-call">What the first call should cover</h2>
      <p>A useful first call lasts 20 to 30 minutes. By the end you should know:</p>
      <ul>
        <li>Who will design and build your site, and who you&apos;ll talk to during the project</li>
        <li>Live websites they&apos;ve built that are close to yours</li>
        <li>How they handle Arabic, if you need it</li>
        <li>Whose name the domain, hosting and logins will be in</li>
        <li>What happens after launch, and what support costs</li>
        <li>When you&apos;ll receive a written quote</li>
      </ul>

      <h2 id="replies">Reading the replies</h2>
      <Callout title="Good signs and warning signs">
        <ul>
          <li><strong>Good:</strong> questions about your customers and goals before a price.</li>
          <li><strong>Good:</strong> links to live work in your industry or of a similar size.</li>
          <li><strong>Good:</strong> a written quote that names pages and features.</li>
          <li><strong>Warning:</strong> a fixed price within minutes, with no questions.</li>
          <li><strong>Warning:</strong> promises of first-page Google rankings.</li>
          <li><strong>Warning:</strong> pressure to pay in full before any design is shown.</li>
        </ul>
      </Callout>

      <h2 id="contact-us">How to contact Ivoniz</h2>
      <p>If you&apos;d like us to be one of the companies you contact:</p>
      <ul>
        <li><strong>Phone and WhatsApp:</strong> <a href="tel:+919645760023">+91 96457 60023</a></li>
        <li><strong>Email:</strong> <a href="mailto:info@ivoniz.com">info@ivoniz.com</a></li>
        <li><strong>Where we are:</strong> Kozhikode, Kerala, India. India is 1 hour 30 minutes ahead of the UAE.</li>
      </ul>
      <p>
        We have no office in Dubai. Dubai clients work with us on WhatsApp and video calls scheduled in Gulf working
        hours. You can also use the form on our{" "}
        <Link href={`${W}/website-development-company-dubai`}>Dubai website development page</Link> or our{" "}
        <Link href="/contact">contact page</Link>.
      </p>
    </ArticleLayout>
  );
}
