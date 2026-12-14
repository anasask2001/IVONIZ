import { WP_DUBAI_RANGE, WOO_PACKAGES, CATALOGUE_PACKAGES, PORTAL_PACKAGES } from "@/components/ecommerce/costs";

/* Wording shared by the Arabic pages. Prices come from costs.js (our own market
   estimates), reworded because "AED 4,000 – 15,000" does not read right-to-left. */
const range = (aed) => {
  const [a, b] = aed.replace("AED ", "").split("–").map((s) => s.trim());
  return b.endsWith("+") ? `من ${a} إلى أكثر من ${b.slice(0, -1)} درهم` : `من ${a} إلى ${b} درهم`;
};

export const PRICE = {
  site: range(WP_DUBAI_RANGE),
  catalogue: range(CATALOGUE_PACKAGES[0].aed),
  bigCatalogue: range(CATALOGUE_PACKAGES[1].aed),
  store: range(WOO_PACKAGES[0].aed),
  bigStore: range(WOO_PACKAGES[1].aed),
  advancedStore: range(WOO_PACKAGES[2].aed),
  portal: range(PORTAL_PACKAGES[0].aed),
};

export const ROWS = {
  site: ["موقع شركة", PRICE.site, "صفحات الشركة ونموذج استفسار وواتساب وأساسيات الظهور في Google"],
  catalogue: ["كتالوج منتجات", PRICE.catalogue, "حتى نحو 100 منتج مع الاستفسار عبر النموذج وواتساب"],
  bigCatalogue: ["كتالوج للموردين", PRICE.bigCatalogue, "مئات المنتجات مع التصفية والرفع الجماعي"],
  store: ["متجر إلكتروني للبداية", PRICE.store, "حتى نحو 100 منتج بقالب جاهز"],
  bigStore: ["متجر إلكتروني للأعمال", PRICE.bigStore, "تصميم خاص وربط مع الأنظمة الأخرى"],
  advancedStore: ["متجر متقدم", PRICE.advancedStore, "إضافات خاصة وربط مع نظام ERP وأكثر من لغة"],
  portal: ["بوابة إلكترونية أساسية", PRICE.portal, "نوع أو نوعان من المستخدمين مع الوظائف الأساسية"],
};
export const COST_COLS = ["المشروع", "تقديرنا للسوق الإماراتي", "ما يشمله"];

/* Arabic text for the client cards (facts from lib/clients.js) */
export const CLIENT_TEXT = {
  "technical-trade-co": { location: "السعودية", about: "مورّد في الخبر لمواد الاتصالات وشبكات تقنية المعلومات وأنظمة الأمن والمكوّنات الصناعية." },
  "elnyca-solutions": { location: "الإمارات", about: "شركة تجارة عامة في دبي تعمل في التوريدات الحكومية والدفاعية وحلول تقنية المعلومات والأمن السيبراني." },
  "gaming-qatar": { location: "قطر", about: "متجر إلكتروني في قطر لأجهزة الألعاب وملحقاتها والقسائم الرقمية." },
  "sky-pure-water": { location: "الإمارات", about: "شركة تورّد مياه الشرب للمنازل والمكاتب والشركات في دبي والشارقة وعجمان." },
  capitalcore: { location: "الإمارات", about: "شركة استشارات أعمال في الإمارات." },
};
export const PROOF_FOOTER = "افتح المواقع من هاتفك واحكم على العمل بنفسك.";

export const TYPES = {
  company: { id: "Company website", label: "موقع شركة" },
  catalogue: { id: "Product catalogue", label: "كتالوج منتجات" },
  store: { id: "Online store", label: "متجر إلكتروني" },
  portal: { id: "Portal / web app", label: "بوابة إلكترونية" },
  redesign: { id: "Redesign", label: "تجديد موقع قائم" },
  addArabic: { id: "Add Arabic", label: "إضافة العربية إلى موقعي" },
  unsure: { id: "Not sure yet", label: "لم أقرر بعد" },
};
export const COUNTRIES = [
  { id: "Saudi Arabia", label: "السعودية" },
  { id: "UAE", label: "الإمارات" },
  { id: "Qatar", label: "قطر" },
  { id: "Oman", label: "عُمان" },
  { id: "Kuwait", label: "الكويت" },
  { id: "Bahrain", label: "البحرين" },
  { id: "Outside the GCC", label: "خارج دول الخليج" },
];

/* Said on every Arabic page, so nobody is surprised on the first call */
export const LANGUAGE_FAQ = {
  q: "بأي لغة نتواصل معكم؟",
  a: "لغة العمل في فريقنا هي الإنجليزية، والاجتماعات تُعقد بها. يمكنك أن تكتب لنا رسالتك الأولى بالعربية. وإن كان فريقك يفضّل العربية في الاجتماعات، فمن الأفضل أن يحضر معك من يتحدث الإنجليزية.",
};

export const W = "/ar";
export const SITE = "https://ivoniz.com";
