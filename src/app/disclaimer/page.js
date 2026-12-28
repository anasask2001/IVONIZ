import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

/* General website disclaimer. Do not add guarantees or results here; prices on the site come from costs.js and are estimates. */

const PAGE_URL = "https://ivoniz.com/disclaimer";
const TITLE = "Disclaimer";
const DESCRIPTION =
  "The limits of the information on ivoniz.com, the website of Ivoniz LLP: general guidance, price estimates, results, client examples and third-party links.";
const UPDATED = { iso: "2026-12-28", label: "28 December 2026" };

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: "Disclaimer | Ivoniz LLP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Ivoniz LLP",
    images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Ivoniz LLP" }],
  },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "General information",
    body: (
      <>
        <p>
          The articles, guides and service pages on ivoniz.com, run by Ivoniz LLP, give general information about
          websites, apps, software and digital marketing. We try to keep them accurate and current, but they are not
          advice for your particular situation. Please talk to us before you make decisions based on them.
        </p>
      </>
    ),
  },
  {
    h: "Prices and timelines",
    body: (
      <>
        <p>
          Prices, cost ranges and timelines on this website are estimates to help you plan. Your actual price and
          schedule depend on your requirements and are confirmed only in a written proposal from us.
        </p>
      </>
    ),
  },
  {
    h: "No guaranteed results",
    body: (
      <>
        <p>
          Search rankings, traffic, leads, sales and advertising results depend on many things we do not control, such
          as Google and Meta, your competitors and your market. We do not guarantee any particular ranking or result,
          and no one can honestly promise a first-page ranking on Google.
        </p>
      </>
    ),
  },
  {
    h: "Legal, tax and regulatory topics",
    body: (
      <>
        <p>
          Some pages mention laws, taxes or rules, such as GST, data protection or rules in other countries. These are
          general notes, not legal or tax advice. Check them with a qualified professional before you act.
        </p>
      </>
    ),
  },
  {
    h: "Client work and trademarks",
    body: (
      <>
        <p>
          Client websites and apps shown on this site belong to their owners and are shown as examples of our work.
          They may have changed since we built them. Other names, logos and trademarks belong to their owners, and
          showing them does not mean those companies endorse us.
        </p>
      </>
    ),
  },
  {
    h: "Links to other websites",
    body: (
      <>
        <p>
          We link to other websites for convenience. We do not control them and are not responsible for their content,
          services or privacy practices.
        </p>
      </>
    ),
  },
  {
    h: "Contact",
    body: (
      <>
        <p>
          If you see something on this website that looks wrong, please tell us at <a href="mailto:info@ivoniz.com">info@ivoniz.com</a>. See also our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </>
    ),
  },
];

export default function DisclaimerPage() {
  return (
    <LegalPage
      url={PAGE_URL}
      label="Disclaimer"
      name={`${TITLE} | Ivoniz LLP`}
      description={DESCRIPTION}
      title="Website"
      outline="Disclaimer"
      updated={UPDATED}
      intro="What you can and cannot rely on from the information on ivoniz.com."
      sections={sections}
    />
  );
}
