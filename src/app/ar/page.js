import Link from "next/link";
import LandingPage, { landingMetadata } from "@/components/site/LandingPage";
import { CLIENT_TEXT, PROOF_FOOTER, ROWS, COST_COLS, TYPES, COUNTRIES, LANGUAGE_FAQ, PRICE, W, SITE } from "@/components/ar/shared";

/* /ar — Arabic main page (hreflang pair of the homepage). Written for Gulf
   companies; links to every country page from its content. */

const page = {
  lang: "ar",
  url: `${SITE}/ar`,
  title: "تصميم مواقع ومتاجر إلكترونية لشركات الخليج | Ivoniz LLP",
  ogTitle: "تصميم مواقع ومتاجر إلكترونية لشركات الخليج",
  description: "نصمّم ونطوّر المواقع والمتاجر الإلكترونية لشركات الخليج بالعربية والإنجليزية. نعمل عن بُعد من كوزيكود في الهند، وبعرض سعر مكتوب ومفصّل.",
  schemaName: "تصميم وتطوير المواقع لشركات الخليج",
  serviceType: "تطوير المواقع الإلكترونية",
  areaServed: ["السعودية", "الإمارات", "قطر", "عُمان"].map((name) => ({ "@type": "Country", name })),
  crumbs: [],
  label: "مواقع · متاجر إلكترونية · بوابات",
  h1: "تصميم وتطوير المواقع",
  h1Outline: "لشركات الخليج",
  intro: "حين يسمع عميل باسم شركتك، يبحث عنها قبل أن يتصل. نبني له موقعًا يجيب عن أسئلته: ماذا تقدّم، وأين تعمل، وكيف يتواصل معك. نعمل بالعربية والإنجليزية من مكتبنا في كوزيكود بولاية كيرالا في الهند، وليس لدينا مكتب في الخليج. لكن يمكنك أن تفتح الآن مواقع بنيناها لشركات في السعودية والإمارات وقطر.",
  cta: "اطلب عرض سعر",
  waMessage: "مرحبًا Ivoniz، أرغب في الاستفسار عن موقع لشركتي.",
  cards: {
    label: "خدماتنا",
    heading: "ماذا نبني لشركتك؟",
    items: [
      { t: "مواقع الشركات", d: "خدماتك ومشاريعك ومناطق عملك، مع زر واتساب ونموذج استفسار في المكان الذي يقرر فيه العميل." },
      { t: "المتاجر الإلكترونية", d: "متجر على Shopify أو WooCommerce بعملتك المحلية، مع التوصيل والضريبة وبوابة دفع تناسب نشاطك.", href: `${W}/ecommerce-website-development` },
      { t: "كتالوج المنتجات", d: "للموردين والموزعين: يتصفح المشتري المنتجات ويطلب عرض سعر، من دون سلة شراء." },
      { t: "المواقع العربية", d: "صفحات من اليمين إلى اليسار لها عناوينها الخاصة، في موقع جديد أو ضمن موقعك الحالي.", href: `${W}/arabic-website-development` },
      { t: "البوابات وتطبيقات الويب", d: "حسابات دخول للعملاء أو الموزعين أو الموظفين، للطلبات والمستندات والموافقات." },
      { t: "تجديد المواقع", d: "نعيد بناء الموقع القديم ليعمل جيدًا على الهاتف، مع تحويل الروابط القديمة حفاظًا على ظهورك في Google." },
    ],
  },
  notes: {
    label: "أين تعمل شركتك؟",
    heading: "لكل سوق تفاصيله",
    intro: "العملة والضريبة ومتطلبات البيع تختلف من بلد إلى آخر. اختر بلدك لترى ما نأخذه في الحسبان.",
    items: [
      [<Link key="sa" href={`${W}/website-development-company-saudi-arabia`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">السعودية</Link>, "مواقع الموردين والمتاجر، ومتطلبات نظام التجارة الإلكترونية، ومدى، والفوترة الإلكترونية."],
      [<Link key="ae" href={`${W}/web-development-company-uae`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">الإمارات</Link>, "شركات الشارقة وعجمان ورأس الخيمة وبقية الإمارات، مع تسعير بالدرهم."],
      [<Link key="dx" href={`${W}/website-development-company-dubai`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">دبي</Link>, "سوق مزدحم ومنافسة عالية في البحث، بالعربية والإنجليزية."],
      [<Link key="ad" href={`${W}/web-development-company-abu-dhabi`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">أبوظبي</Link>, "مواقع تُظهر خبرة الشركة ومؤهلاتها لمشترٍ يقارن بين عدة موردين."],
      [<Link key="qa" href={`${W}/website-development-company-qatar`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">قطر</Link>, "مواقع ومتاجر بالريال القطري، ومن أعمالنا متجر Gaming Qatar."],
      [<Link key="om" href={`${W}/website-development-company-oman`} className="underline underline-offset-8 decoration-black/25 hover:decoration-black">عُمان</Link>, "أسعار بثلاث خانات عشرية، وترخيص التجارة الإلكترونية، ومنصة معروف عُمان."],
    ],
  },
  proof: {
    label: "من أعمالنا",
    heading: "مواقع لشركات خليجية يمكنك فتحها الآن",
    slugs: ["technical-trade-co", "elnyca-solutions", "gaming-qatar", "sky-pure-water", "capitalcore"],
    text: CLIENT_TEXT,
    footer: PROOF_FOOTER,
  },
  costs: {
    heading: "كم يكلّف الموقع؟",
    intro: "هذه تقديراتنا لأسعار السوق في الإمارات بالدرهم، وليست أرقامًا منشورة ولا عروض أسعار. الغرض منها أن تأخذ فكرة عن حجم الميزانية.",
    cols: COST_COLS,
    rows: [ROWS.site, ROWS.catalogue, ROWS.store, ROWS.bigStore, ROWS.portal],
    footer: "أكثر ما يغيّر السعر: عدد الصفحات والمنتجات، واللغة الثانية، والربط مع الأنظمة الأخرى.",
  },
  process: {
    heading: "من أول مكالمة إلى الإطلاق",
    steps: [
      ["مكالمة قصيرة", "نتعرّف على نشاطك وعملائك وما تنتظره من الموقع."],
      ["نطاق مكتوب وعرض سعر", "الصفحات واللغات والمزايا والمواعيد والتكاليف السنوية في مستند واحد، قبل أي دفعة."],
      ["التصميم", "تراجع شاشات الهاتف والحاسوب على رابط خاص وتكتب ملاحظاتك."],
      ["البناء والاختبار", "نختبر النماذج وواتساب والدفع والصفحات العربية قبل الإطلاق."],
      ["الإطلاق باسمك", "النطاق والاستضافة وحسابات الإدارة مسجّلة باسم شركتك."],
    ],
  },
  form: {
    heading: "حدّثنا عن مشروعك",
    text: "ماذا تبيع، ولمن، وهل تحتاج إلى العربية أو الدفع الإلكتروني؟ نرد عليك بأسئلتنا ثم بعرض سعر مكتوب ومفصّل.",
    aside: "فريقنا في كوزيكود بولاية كيرالا، الهند. ليس لدينا مكتب في الخليج.",
    props: {
      idPrefix: "arh", subject: "موقع لشركتي", leadType: "website_arabic_home", location: "ar_home_form", requirePlace: true,
      question: "ماذا تحتاج؟", messageHint: "نشاطك، وعدد الصفحات أو المنتجات تقريبًا.", phonePlaceholder: "+966 …",
      types: [TYPES.company, TYPES.store, TYPES.catalogue, TYPES.portal, TYPES.redesign, TYPES.unsure],
      places: COUNTRIES,
    },
  },
  faqs: [
    { q: "هل لديكم مكتب في الخليج؟", a: "لا. مكتبنا في كوزيكود بولاية كيرالا في الهند. نعمل مع شركات الخليج عبر مكالمات الفيديو وواتساب، وفرق التوقيت صغير." },
    LANGUAGE_FAQ,
    { q: "من يكتب النصوص العربية للموقع؟", a: "فريقك أو مترجم تختاره. نحن نبني الصفحات العربية ونضبط الاتجاه والخطوط وإعدادات Google، ونوصي بأن يراجع النصوص شخص لغته الأم العربية قبل الإطلاق." },
    { q: "كم يكلّف تصميم موقع لشركة؟", a: `نقدّر سعر موقع الشركة في السوق الإماراتي بنحو ${PRICE.site}، والمتجر الإلكتروني للبداية ${PRICE.store}. بعد مكالمة قصيرة نرسل لك عرض سعر مفصّلًا.` },
    { q: "من يملك الموقع بعد التسليم؟", a: "شركتك. نسجّل النطاق والاستضافة وحسابات الإدارة باسمها، وتستطيع الانتقال إلى مزوّد آخر متى شئت." },
  ],
};

export const metadata = landingMetadata(page);
export default function Page() {
  return <LandingPage page={page} />;
}
