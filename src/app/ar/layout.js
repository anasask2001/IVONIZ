import { IBM_Plex_Sans_Arabic } from "next/font/google";
import ArHeader from "@/components/ar/ArHeader";

const arabicFont = IBM_Plex_Sans_Arabic({
  variable: "--font-ar",
  subsets: ["arabic"],
  weight: ["300", "400", "600"],
});

/* Right-to-left wrapper for every Arabic page. <html lang dir> is set by
   scripts/arabic-html.mjs in the built files and by ArHeader in the browser. */
export default function ArabicLayout({ children }) {
  return (
    <div lang="ar" dir="rtl" className={`ar ${arabicFont.variable}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-200 focus:px-5 focus:py-3 focus:rounded-full focus:bg-black focus:text-white focus:text-sm focus:font-semibold focus:shadow-2xl">
        انتقل إلى المحتوى
      </a>
      <ArHeader />
      {children}
    </div>
  );
}
