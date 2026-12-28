import ContactPageClient from "@/components/ContactPageClient";
import { webPageSchema, breadcrumbSchema, ORG_ID } from "@/lib/schema";

const pageSchema = webPageSchema({
  url: "https://ivoniz.com/contact",
  name: "Contact Ivoniz LLP | Kozhikode, Kerala",
  description:
    "Get in touch with Ivoniz LLP, Kozhikode (Calicut), Kerala: main office in Palazhi and a workspace at HiLITE Business Park. Call +91 96457 60023 or +91 81138 47950 (Sales) for web development, app development, and digital marketing enquiries.",
  type: "ContactPage",
});
pageSchema.mainEntity = { "@id": ORG_ID };

const pageBreadcrumb = breadcrumbSchema([
  { name: "Contact", url: "https://ivoniz.com/contact" },
]);

export const metadata = {
  title: "Contact Us — Kozhikode, Kerala",
  description:
    "Contact Ivoniz LLP in Kozhikode, Kerala (Palazhi and HiLITE Business Park) for websites, apps and digital marketing. Call +91 96457 60023 today.",
  alternates: {
    canonical: "https://ivoniz.com/contact",
  },
  openGraph: {
    siteName: "Ivoniz LLP",
    title: "Contact Ivoniz LLP | Kozhikode, Kerala",
    description:
      "Get in touch with Ivoniz LLP in Kozhikode (Calicut), Kerala. Web development, app development, and digital marketing.",
    url: "https://ivoniz.com/contact",
    type: "website",
    images: [
      {
        url: "/ivoniz-og-image.webp",
        width: 1734,
        height: 907,
        alt: "Ivoniz LLP",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Ivoniz LLP | Kozhikode, Kerala",
    description: "Web development, app development, and digital marketing from Kozhikode, Kerala.",
    images: ["/ivoniz-og-image.webp"],
  },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageBreadcrumb) }} />
      <ContactPageClient />
    </>
  );
}
