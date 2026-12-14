import Link from "next/link";
import { arabicFor } from "@/lib/arabic";

/* "العربية" link on an English page that has an Arabic version */
export default function LanguageLink({ url }) {
  const href = arabicFor(url.replace("https://ivoniz.com", ""));
  if (!href) return null;
  return (
    <Link href={href} hrefLang="ar" lang="ar" dir="rtl" className="shrink-0 -my-3 inline-flex items-center min-h-11 px-4 rounded-full border border-white/20 text-[14px] text-white/80 hover:bg-white hover:text-black transition-colors">
      العربية
    </Link>
  );
}
