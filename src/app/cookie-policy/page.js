import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

/* Lists only what the site really loads: GA4 (gtag.js; GTM was removed 23 Nov 2026), Meta Pixel, reCAPTCHA v3, the Google Maps embed and the lead popup's local/session storage (see LeadPopup.jsx). Update this page if a tracker is added or removed. */

const PAGE_URL = "https://ivoniz.com/cookie-policy";
const TITLE = "Cookie Policy";
const DESCRIPTION =
  "The cookies and browser storage used on ivoniz.com, the website of Ivoniz LLP, why they are used and how to control them.";
const UPDATED = { iso: "2026-12-28", label: "28 December 2026" };

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: "Cookie Policy | Ivoniz LLP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Ivoniz LLP",
    images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Ivoniz LLP" }],
  },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "What cookies are",
    body: (
      <>
        <p>
          Cookies are small text files a website saves in your browser. Similar tools, such as your browser&apos;s
          local storage, do the same job without being cookies. This policy covers both, and explains how
          ivoniz.com, run by Ivoniz LLP, uses them. For how we handle personal information in general, see our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </>
    ),
  },
  {
    h: "Cookies set by other services",
    body: (
      <>
        <p>Our own pages do not set cookies. These services load on the site and may set their own:</p>
        <ul>
          <li>
            <strong>Google Analytics 4 (Google tag).</strong> Counts visits and shows us which pages and
            buttons are used. Typical cookies: <code>_ga</code> and <code>_ga_*</code>, usually kept for up to two
            years.
          </li>
          <li>
            <strong>Meta Pixel.</strong> Measures visits and enquiries that come from our Facebook and Instagram ads,
            and may be used to show you our ads later. Typical cookie: <code>_fbp</code>, usually kept for about three
            months.
          </li>
          <li>
            <strong>Google reCAPTCHA.</strong> Checks that contact-form enquiries come from a person, not a spam bot.
            It may set a cookie such as <code>_GRECAPTCHA</code>.
          </li>
          <li>
            <strong>Google Maps.</strong> The map in the footer may set Google cookies when it loads.
          </li>
        </ul>
        <p>
          These cookies belong to Google and Meta, which decide their names and how long they last, and may change
          them. Their policies explain more:{" "}
          <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">Google</a> and{" "}
          <a href="https://www.facebook.com/privacy/policies/cookies/" target="_blank" rel="noopener noreferrer">Meta</a>.
        </p>
      </>
    ),
  },
  {
    h: "Storage our own site uses",
    body: (
      <>
        <p>To avoid showing you the enquiry pop-up too often, the site keeps three small items in your browser:</p>
        <ul>
          <li>
            <code>ivz_lead_popup</code> (local storage): set after you send an enquiry from the pop-up, so it does not
            appear again for 180 days.
          </li>
          <li>
            <code>ivz_lead_popup_closed</code> (session storage): remembers that you closed the pop-up during this
            visit.
          </li>
          <li>
            <code>ivz_t0</code> (session storage): the time your visit started, so the pop-up waits before it appears.
          </li>
        </ul>
        <p>
          Session storage is cleared when you close the tab. None of these items is sent to us or to anyone else, and
          none of them identifies you.
        </p>
      </>
    ),
  },
  {
    h: "How to control cookies",
    body: (
      <>
        <ul>
          <li>Block or delete cookies and site data in your browser settings. The site still works without them.</li>
          <li>
            Opt out of Google Analytics with the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>.
          </li>
          <li>
            Manage ad personalisation in your{" "}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google</a> and{" "}
            <a href="https://www.facebook.com/adpreferences/" target="_blank" rel="noopener noreferrer">Meta</a> ad settings.
          </li>
        </ul>
        <p>
          If you block reCAPTCHA, the contact form may not send. You can still reach us on WhatsApp, by phone or at{" "}
          <a href="mailto:info@ivoniz.com">info@ivoniz.com</a>.
        </p>
      </>
    ),
  },
  {
    h: "Changes and questions",
    body: (
      <>
        <p>
          If we add or remove a service that uses cookies, we will update this page and the date at the top.
          Questions about cookies can go to <a href="mailto:info@ivoniz.com">info@ivoniz.com</a>.
        </p>
      </>
    ),
  },
];

export default function CookiePolicyPage() {
  return (
    <LegalPage
      url={PAGE_URL}
      label="Cookie Policy"
      name={`${TITLE} | Ivoniz LLP`}
      description={DESCRIPTION}
      title="Cookie"
      outline="Policy"
      updated={UPDATED}
      intro="Which cookies and browser storage ivoniz.com uses, what they are for, and how you can control them."
      sections={sections}
    />
  );
}
