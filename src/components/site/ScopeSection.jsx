import Link from "next/link";
import { PAD, Heading } from "@/components/site/SiteUI";

/* Scope brief above the quote form, and the link line under a hero intro.
   First added on the live server by the Hostinger AI (2 Jan 2027) and moved
   into the source so a deploy keeps them. Location pages are linked here, in
   the page content, and never from the menu or footer. */

const LINK = "text-white underline underline-offset-4 decoration-white/30 hover:decoration-white";

export default function ScopeSection({ id = "market-brief", heading, paras, links }) {
  return (
    <section id={id} className={`py-14 sm:py-24 ${PAD} bg-black border-t border-white/10 scroll-mt-20`}>
      <div className="mx-auto max-w-[1400px] grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-20 items-start">
        <div>
          <Heading>{heading}</Heading>
          {paras.map((p) => <p key={p} className="mt-6 text-[16px] text-white/70 leading-relaxed max-w-[760px]">{p}</p>)}
        </div>
        <ul className="border-t border-white/10">
          {links.map(([label, href]) => (
            <li key={label} className="border-b border-white/10">
              {href.startsWith("#")
                ? <a href={href} className={`block py-4 text-[16px] ${LINK}`}>{label}</a>
                : <Link href={href} className={`block py-4 text-[16px] ${LINK}`}>{label}</Link>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* Sits inside the hero paragraph, so it renders as spans. */
export function HeroLinks({ links }) {
  return (
    <span className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
      {links.map(([label, href]) => <Link key={href} href={href} className={LINK}>{label}</Link>)}
    </span>
  );
}
