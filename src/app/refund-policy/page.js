import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

/* Terms given by the owner on 28 Dec 2026: 50% advance; the advance is not refunded if the client cancels, before or after work starts; approved refunds paid within 30 days. A signed proposal or agreement overrides this page. */

const PAGE_URL = "https://ivoniz.com/refund-policy";
const TITLE = "Refund & Cancellation Policy";
const DESCRIPTION =
  "Ivoniz LLP's refund and cancellation policy for website, app, software and digital marketing projects: advance payment, cancellations and refunds.";
const UPDATED = { iso: "2026-12-28", label: "28 December 2026" };

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: "Refund & Cancellation Policy | Ivoniz LLP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Ivoniz LLP",
    images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Ivoniz LLP" }],
  },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "Where this policy applies",
    body: (
      <>
        <p>
          This policy covers website, app, software, design and digital marketing work by Ivoniz LLP. Each project
          also has a proposal or agreement. If that document says something different from this page, the proposal
          or agreement applies. See also our <Link href="/terms">Terms of Service</Link>.
        </p>
      </>
    ),
  },
  {
    h: "Advance payment",
    body: (
      <>
        <ul>
          <li>We ask for an advance of 50% of the project fee before we start work.</li>
          <li>
            The balance is due as set out in your proposal, for example on delivery or in milestones, before the
            finished work is handed over or launched.
          </li>
        </ul>
      </>
    ),
  },
  {
    h: "If you cancel a project",
    body: (
      <>
        <ul>
          <li>Tell us in writing at <a href="mailto:info@ivoniz.com">info@ivoniz.com</a>.</li>
          <li>
            <strong>The advance is non-refundable</strong>, whether you cancel before or after work has started. It
            reserves our team&apos;s time for your project.
          </li>
          <li>
            Any milestone payments you have already made for completed work are also not refunded.
          </li>
          <li>
            Once you have paid what is due, we will hand over the work completed up to the cancellation, as your
            agreement sets out.
          </li>
        </ul>
      </>
    ),
  },
  {
    h: "Monthly services",
    body: (
      <>
        <p>
          For monthly services, such as SEO, social media management, Google Ads management or maintenance, you can
          stop the service by giving the notice set out in your agreement. Fees for months already paid are not
          refunded.
        </p>
      </>
    ),
  },
  {
    h: "Third-party costs",
    body: (
      <>
        <p>
          Money paid to other companies for your project is not refundable by us. This includes domain names,
          hosting, software or theme licences, app store fees and advertising budgets paid to Google, Meta or other
          platforms. These follow the provider&apos;s own refund rules.
        </p>
      </>
    ),
  },
  {
    h: "When we refund",
    body: (
      <>
        <p>
          If a refund is approved, for example where you paid twice by mistake, paid more than the invoice, or your
          agreement provides for one, we will pay it to the original payment method within 30 days of approval.
        </p>
      </>
    ),
  },
  {
    h: "If we cancel",
    body: (
      <>
        <p>
          If we have to stop a project for reasons on our side, we will tell you in writing and agree the next steps
          with you, including what happens to work done and payments made.
        </p>
      </>
    ),
  },
  {
    h: "Questions",
    body: (
      <>
        <p>
          Write to <a href="mailto:info@ivoniz.com">info@ivoniz.com</a> or call <a href="tel:+919645760023">+91 96457 60023</a>. Nothing in this policy takes
          away rights you have under Indian law.
        </p>
      </>
    ),
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPage
      url={PAGE_URL}
      label="Refund & Cancellation Policy"
      name={`${TITLE} | Ivoniz LLP`}
      description={DESCRIPTION}
      title="Refund & Cancellation"
      outline="Policy"
      updated={UPDATED}
      intro="How advance payments, cancellations and refunds work for projects with Ivoniz LLP."
      sections={sections}
    />
  );
}
