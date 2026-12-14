"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { FaWhatsapp } from "react-icons/fa";
import { FiMenu } from "react-icons/fi";
import { track } from "@/components/comparison/Interactive";
import { waLink } from "@/components/site/SiteUI";
import { englishFor } from "@/lib/arabic";

/* Country pages are not listed here: they are linked from the page content only. */
const LINKS = [
  ["الرئيسية", "/ar"],
  ["المتاجر الإلكترونية", "/ar/ecommerce-website-development"],
  ["المواقع العربية", "/ar/arabic-website-development"],
];

export default function ArHeader() {
  const pathname = (usePathname() || "/ar").replace(/(.)\/$/, "$1");

  /* The built HTML already has these; this covers in-site navigation and dev. */
  useEffect(() => {
    const el = document.documentElement;
    el.lang = "ar";
    el.dir = "rtl";
    return () => {
      el.lang = "en";
      el.removeAttribute("dir");
    };
  }, []);

  const nav = LINKS.map(([label, href]) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined} className={`inline-flex items-center min-h-11 text-[15px] transition-colors hover:text-white ${pathname === href ? "text-white" : "text-white/65"}`}>
      {label}
    </Link>
  ));

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-black text-white border-b border-white/10">
      <div className="mx-auto max-w-[1500px] h-[68px] px-4 sm:px-6 lg:px-10 xl:px-16 flex items-center justify-between gap-3">
        <Link href="/ar" aria-label="Ivoniz، الصفحة الرئيسية" dir="ltr" className="inline-flex items-center gap-1.5 min-h-11">
          <Image src="/icons/ivoniz-logo1.png" alt="" width={40} height={40} className="invert" style={{ objectFit: "contain" }} />
          <span className="text-[17px] font-bold">IVONIZ</span>
        </Link>
        <nav aria-label="القائمة الرئيسية" className="hidden lg:flex items-center gap-8">{nav}</nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <a
            href={waLink("مرحبًا Ivoniz، أرغب في الاستفسار عن موقع لشركتي.")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل معنا عبر واتساب"
            onClick={() => track("whatsapp_click", { location: "ar_header" })}
            className="w-11 h-11 grid place-items-center text-[19px] text-white/80 hover:text-white"
          >
            <FaWhatsapp aria-hidden="true" />
          </a>
          <Link href={englishFor(pathname)} hrefLang="en" lang="en" dir="ltr" className="inline-flex items-center min-h-11 px-4 rounded-full border border-white/20 text-[14px] text-white/80 hover:bg-white hover:text-black transition-colors">
            English
          </Link>
          <details key={pathname} className="lg:hidden group">
            <summary aria-label="القائمة" className="w-11 h-11 grid place-items-center text-[21px] cursor-pointer list-none [&::-webkit-details-marker]:hidden"><FiMenu aria-hidden="true" /></summary>
            <nav aria-label="قائمة الهاتف" className="absolute inset-x-0 top-[68px] bg-black border-b border-white/10 px-4 sm:px-6 py-3 flex flex-col">{nav}</nav>
          </details>
        </div>
      </div>
    </header>
  );
}
