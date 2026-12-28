import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";
import { REGISTRATION, OFFICES, MAIN_OFFICE, PHONE, EMAIL } from "@/lib/offices";

/* Company legal information: registered name, structure, LLPIN, date of
   incorporation, offices and the Certificate of Incorporation.

   CERTIFICATE: put the file in public/legal/ with one of the names below. The
   page finds it at build time; until then it offers a copy on request.
   Use only a copy with the PAN and TAN hidden; the unredacted original stays
   out of public/ and git (see .gitignore). */

const PAGE_URL = "https://ivoniz.com/company-information";
const TITLE = "Company Information";
const DESCRIPTION =
  "Company details of Ivoniz LLP, a Limited Liability Partnership registered in India: LLPIN, incorporation date, offices and certificate.";
const UPDATED = { iso: "2026-12-28", label: "28 December 2026" };

const CERT_NAMES = ["ivoniz-llp-certificate-of-incorporation.pdf", "ivoniz-llp-certificate-of-incorporation.webp", "ivoniz-llp-certificate-of-incorporation.jpg", "ivoniz-llp-certificate-of-incorporation.png"];
const CERT = CERT_NAMES.find((n) => fs.existsSync(path.join(process.cwd(), "public", "legal", n)));
const CERT_URL = CERT ? `/legal/${CERT}` : null;
const CERT_IS_PDF = CERT?.endsWith(".pdf");

const INCORPORATED_LABEL = new Date(`${REGISTRATION.incorporated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "website",
    title: "Company Information | Ivoniz LLP",
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: "Ivoniz LLP",
    images: [{ url: "/ivoniz-og-image.webp", width: 1734, height: 907, alt: "Ivoniz LLP" }],
  },
  robots: { index: true, follow: true },
};

const ROWS = [
  ["Legal name", REGISTRATION.legalName],
  ["Legal structure", "Limited Liability Partnership (LLP), incorporated under the Limited Liability Partnership Act, 2008 (India)"],
  ["LLPIN", REGISTRATION.llpin],
  ["Date of incorporation", <time key="d" dateTime={REGISTRATION.incorporated}>{INCORPORATED_LABEL}</time>],
  ["Registered office", MAIN_OFFICE.oneLine],
  ["Brand name", "Ivoniz"],
  ["Website", <a key="w" href="https://ivoniz.com">ivoniz.com</a>],
  ["Email", <a key="e" href={`mailto:${EMAIL}`}>{EMAIL}</a>],
  ["Phone", <a key="p" href={PHONE.tel}>{PHONE.display}</a>],
];

const sections = [
  {
    h: "Company details",
    body: (
      <dl className="border-t border-black/10">
        {ROWS.map(([k, v]) => (
          <div key={k} className="grid sm:grid-cols-[220px_1fr] gap-1 sm:gap-6 py-3.5 border-b border-black/10">
            <dt className="text-[13px] font-semibold uppercase tracking-[0.12em] text-black/55 sm:pt-0.5">{k}</dt>
            <dd className="text-black/80">{v}</dd>
          </div>
        ))}
      </dl>
    ),
  },
  {
    h: "Offices",
    body: (
      <>
        <div className="grid sm:grid-cols-2 gap-4">
          {OFFICES.map((o) => (
            <div key={o.id} className="rounded-xl border border-black/10 bg-white p-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.15em] text-black/55">{o.type}</p>
              <address className="mt-2 not-italic text-black/80 leading-relaxed">
                {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
              </address>
              <a href={o.maps} target="_blank" rel="noreferrer" className="mt-3 inline-block text-[14px]">Get directions</a>
            </div>
          ))}
        </div>
        <p>
          Ivoniz LLP operates from its registered office in Palazhi, Kozhikode, which is also our main office, with an additional workspace at HiLITE
          Business Park. Please <Link href="/contact">contact us</Link> before visiting.
        </p>
      </>
    ),
  },
  {
    h: "Certificate of Incorporation",
    body: CERT_URL ? (
      <>
        <p>
          The Certificate of Incorporation issued for {REGISTRATION.legalName} (LLPIN {REGISTRATION.llpin}),
          issued by the Ministry of Corporate Affairs, Central Registration Centre, Manesar. The LLP&apos;s PAN and TAN
          are hidden on this copy.
        </p>
        {CERT_IS_PDF ? (
          <p>
            <a href={CERT_URL} target="_blank" rel="noopener">View the Certificate of Incorporation (PDF)</a>
          </p>
        ) : (
          <a href={CERT_URL} target="_blank" rel="noopener" className="block rounded-xl border border-black/10 bg-white p-2 sm:p-3 no-underline">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, plain image is fine here */}
            <img src={CERT_URL} alt={`Certificate of Incorporation of ${REGISTRATION.legalName}, LLPIN ${REGISTRATION.llpin}`} className="w-full max-w-[682px] mx-auto h-auto" loading="lazy" />
          </a>
        )}
      </>
    ) : (
      <p>
        {REGISTRATION.legalName} was incorporated on {INCORPORATED_LABEL} (LLPIN {REGISTRATION.llpin}). A copy of the
        Certificate of Incorporation is available on request: email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    ),
  },
  {
    h: "Check our registration",
    body: (
      <p>
        Anyone can check our registration on the Ministry of Corporate Affairs website,{" "}
        <a href="https://www.mca.gov.in/" target="_blank" rel="noopener noreferrer">mca.gov.in</a>: open the Master
        Data search for companies and LLPs and enter LLPIN {REGISTRATION.llpin}.
      </p>
    ),
  },
  {
    h: "Our name",
    body: (
      <p>
        Our only legal name is {REGISTRATION.legalName}, and Ivoniz is our brand. We are a Limited Liability
        Partnership, not a private limited company. If a listing or document shows a different company name for
        us, please <a href={`mailto:${EMAIL}`}>let us know</a>.
      </p>
    ),
  },
  {
    h: "Policies",
    body: (
      <ul>
        <li><Link href="/privacy">Privacy Policy</Link>: what information we collect and how we use it.</li>
        <li><Link href="/terms">Terms of Service</Link>: the terms for using this website.</li>
        <li><Link href="/cookie-policy">Cookie Policy</Link>: the cookies and browser storage the site uses.</li>
        <li><Link href="/data-protection">Data Protection Policy</Link>: how we protect personal data and how to use your rights.</li>
        <li><Link href="/refund-policy">Refund &amp; Cancellation Policy</Link>: advance payments, cancellations and refunds.</li>
        <li><Link href="/disclaimer">Disclaimer</Link>: the limits of the information on this website.</li>
      </ul>
    ),
  },
  {
    h: "Legal and compliance questions",
    body: (
      <p>
        Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call <a href={PHONE.tel}>{PHONE.display}</a>.
      </p>
    ),
  },
];

export default function CompanyInformationPage() {
  return (
    <LegalPage
      url={PAGE_URL}
      label="Company Information"
      name={`${TITLE} | Ivoniz LLP`}
      description={DESCRIPTION}
      title="Company"
      outline="Information"
      updated={UPDATED}
      intro="Registration details of Ivoniz LLP, our offices and our Certificate of Incorporation."
      sections={sections}
    />
  );
}
