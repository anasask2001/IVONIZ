import Link from "next/link";
import { PAD, Label, Heading } from "@/components/site/SiteUI";

/* "For Gulf businesses" strip on the service hubs: links from a Kerala-focused
   page to the matching Gulf pages. Location pages are linked here, in the page
   content, and never from the menu or footer. */
export default function GulfLinks({ heading, text, links }) {
  return (
    <section className={`relative py-14 sm:py-24 ${PAD} bg-black`}>
      <div className="mx-auto max-w-[1400px] grid lg:grid-cols-[1fr_1.2fr] gap-8 lg:gap-20 items-start">
        <div>
          <Label>For Gulf Businesses</Label>
          <Heading>{heading}</Heading>
          <p className="mt-6 text-[15.5px] leading-relaxed text-white/65">{text}</p>
        </div>
        <ul className="border-t border-white/10">
          {links.map(([label, href]) => (
            <li key={href} className="border-b border-white/10">
              <Link href={href} className="block py-5 text-[16.5px] text-white/85 underline underline-offset-4 decoration-white/25 hover:text-white hover:decoration-white">{label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
