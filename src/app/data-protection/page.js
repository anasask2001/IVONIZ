import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

/* Based on India's Digital Personal Data Protection Act, 2023. Describes only what the site and team really do (contact-mail.php emails enquiries to info@ivoniz.com, no database, hashed IP kept about an hour for rate limiting). Keep the wording hedged: the Act's rules come into force in phases. */

const PAGE_URL = "https://ivoniz.com/data-protection";
const TITLE = "Data Protection Policy";
const DESCRIPTION =
  "How Ivoniz LLP, Kozhikode, Kerala, protects personal data under India's Digital Personal Data Protection Act, 2023, for website visitors, enquiries and client projects.";
const UPDATED = { iso: "2026-12-28", label: "28 December 2026" };

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: "Data Protection Policy | Ivoniz LLP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Ivoniz LLP",
    images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Ivoniz LLP" }],
  },
  robots: { index: true, follow: true },
};

const sections = [
  {
    h: "Who this policy covers",
    body: (
      <>
        <p>
          Ivoniz LLP (LLPIN ADB-3273), Kozhikode, Kerala, follows this policy when it handles personal data of people
          who visit ivoniz.com, people who contact us, and our clients and their customers. It works alongside our{" "}
          <Link href="/privacy">Privacy Policy</Link>, which lists what this website collects, and our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link>.
        </p>
        <p>
          We aim to follow India&apos;s{" "}
          <a href="https://www.trai.gov.in/sites/default/files/2024-09/DPDT_11082024.pdf" target="_blank" rel="noopener noreferrer">Digital Personal Data Protection Act, 2023</a>, and its rules as they come into
          force.
        </p>
      </>
    ),
  },
  {
    h: "Our two roles",
    body: (
      <>
        <ul>
          <li>
            <strong>For our own enquiries and clients</strong>, we decide why and how the data is used. Under the Act
            this makes us the Data Fiduciary.
          </li>
          <li>
            <strong>For client projects</strong>, such as a website, app, CRM or chatbot that stores your customers&apos;
            details, we handle that data only on the client&apos;s instructions and under our agreement with them. The
            client remains responsible for it, and their customers should contact the client first.
          </li>
        </ul>
      </>
    ),
  },
  {
    h: "What we collect and why",
    body: (
      <>
        <ul>
          <li>
            <strong>Enquiries.</strong> When you send our contact form or pop-up, we receive the details you enter,
            such as your name, phone, email, location, the service you need and your message, plus the page you sent
            it from. We use them only to reply, prepare a quote and deliver work you ask for.
          </li>
          <li>
            <strong>Messages and calls.</strong> If you contact us on WhatsApp, by phone or by email, we receive your
            number or address and what you send.
          </li>
          <li>
            <strong>Website use.</strong> Google Analytics, Meta Pixel and Google reCAPTCHA collect information about
            your device and visit, as explained in our <Link href="/cookie-policy">Cookie Policy</Link>.
          </li>
        </ul>
        <p>We do not sell personal data, and we do not use it for anything you would not expect from the list above.</p>
      </>
    ),
  },
  {
    h: "How the contact form handles your data",
    body: (
      <>
        <ul>
          <li>
            The form sends your enquiry by email to <a href="mailto:info@ivoniz.com">info@ivoniz.com</a>. The website does not keep a database of enquiries.
          </li>
          <li>
            To stop spam, the form checks your request with Google reCAPTCHA and keeps a coded (hashed) version of your
            IP address briefly on our server, to limit how many messages one connection can send in an hour.
          </li>
          <li>
            If the form cannot send, it opens WhatsApp or your own email app instead, and nothing is sent until you
            choose to send it.
          </li>
        </ul>
      </>
    ),
  },
  {
    h: "Who receives data",
    body: (
      <>
        <p>We share personal data only with services we need to run the business, and only as much as they need:</p>
        <ul>
          <li>our email and website hosting providers, which carry and store enquiry emails;</li>
          <li>Google and Meta, for the analytics, advertising and spam-check services named above;</li>
          <li>WhatsApp, when you choose to message us there;</li>
          <li>authorities, when the law requires it.</li>
        </ul>
        <p>Some of these providers may store data outside India, under their own safeguards and policies.</p>
      </>
    ),
  },
  {
    h: "How long we keep it",
    body: (
      <>
        <p>
          We keep enquiries and project records only as long as we need them to respond, deliver the project, support
          it afterwards and meet our legal, tax and accounting duties. After that we delete them. If you ask us to
          delete your data earlier, we will, unless the law requires us to keep it.
        </p>
      </>
    ),
  },
  {
    h: "How we protect it",
    body: (
      <>
        <ul>
          <li>The website is served only over HTTPS.</li>
          <li>Only the team members who need enquiry or client data can access it.</li>
          <li>Client logins, hosting and admin details are shared only with the people working on that project.</li>
          <li>When a project ends, we return or delete client data as our agreement sets out.</li>
        </ul>
        <p>
          If a breach affects your personal data, we will tell you and the authorities as the law requires.
        </p>
      </>
    ),
  },
  {
    h: "Your rights",
    body: (
      <>
        <p>Under the Act you can ask us to:</p>
        <ul>
          <li>tell you what personal data we hold about you and how we use it;</li>
          <li>correct, complete or update it;</li>
          <li>delete it, once we no longer need to keep it;</li>
          <li>withdraw consent you gave earlier, for future use;</li>
          <li>name someone to use these rights for you if you die or cannot act yourself.</li>
        </ul>
        <p>
          Email <a href="mailto:info@ivoniz.com">info@ivoniz.com</a> with your request. We may ask you to confirm who you are before we act on it.
        </p>
      </>
    ),
  },
  {
    h: "Complaints",
    body: (
      <>
        <p>
          If you are unhappy with how we handled your data, write to <a href="mailto:info@ivoniz.com">info@ivoniz.com</a> first, and we will try to put it right.
          If you are still not satisfied, the Act lets you complain to the Data Protection Board of India.
        </p>
      </>
    ),
  },
  {
    h: "Changes to this policy",
    body: (
      <>
        <p>
          We will update this page and the date at the top when our practices or the law change.
        </p>
      </>
    ),
  },
];

export default function DataProtectionPage() {
  return (
    <LegalPage
      url={PAGE_URL}
      label="Data Protection Policy"
      name={`${TITLE} | Ivoniz LLP`}
      description={DESCRIPTION}
      title="Data Protection"
      outline="Policy"
      updated={UPDATED}
      intro="How Ivoniz LLP protects the personal data it handles, and how you can use your rights over it."
      sections={sections}
    />
  );
}
