/* Every Arabic page, in one place. Used by the sitemaps (with hreflang), the
   "العربية" link on English pages and the "English" link on Arabic ones.
   `en` is the matching English page. `pair: false` = related, but not the same
   content, so no hreflang is declared for it. */
const W = "/website-development";

export const ARABIC_PAGES = [
  { path: "/ar", en: "/", label: "الصفحة الرئيسية بالعربية" },
  { path: "/ar/website-development-company-saudi-arabia", en: `${W}/website-development-company-saudi-arabia`, label: "مواقع للشركات في السعودية" },
  { path: "/ar/web-development-company-uae", en: `${W}/web-development-company-uae`, label: "مواقع للشركات في الإمارات" },
  { path: "/ar/website-development-company-dubai", en: `${W}/website-development-company-dubai`, label: "مواقع للشركات في دبي" },
  { path: "/ar/web-development-company-abu-dhabi", en: `${W}/web-development-company-abu-dhabi`, label: "مواقع للشركات في أبوظبي" },
  { path: "/ar/website-development-company-qatar", en: `${W}/website-development-company-qatar`, label: "مواقع للشركات في قطر" },
  { path: "/ar/website-development-company-oman", en: `${W}/website-development-company-oman`, label: "مواقع للشركات في عُمان" },
  { path: "/ar/ecommerce-website-development", en: `${W}/ecommerce-website-development`, label: "تصميم المتاجر الإلكترونية" },
  { path: "/ar/arabic-website-development", en: `${W}/arabic-website-development`, label: "المواقع العربية وثنائية اللغة" },
];

const paired = ARABIC_PAGES.filter((p) => p.pair !== false);
export const arabicFor = (enPath) => paired.find((p) => p.en === enPath)?.path;
export const englishFor = (arPath) => ARABIC_PAGES.find((p) => p.path === arPath)?.en || "/";

/* hreflang set for a path, or null. Both versions list the same set. */
export function alternatesFor(path) {
  const p = paired.find((x) => x.en === path || x.path === path);
  return p ? [["en", p.en], ["ar", p.path], ["x-default", p.en]] : null;
}

/* The same set for page metadata (spread into `alternates`). */
export function hreflangFor(url) {
  const set = alternatesFor(url.replace("https://ivoniz.com", "") || "/");
  return set ? { languages: Object.fromEntries(set.map(([lang, path]) => [lang, `https://ivoniz.com${path}`])) } : {};
}

export const isArabicPath = (pathname) => /^\/ar(\/|$)/.test(pathname || "");
