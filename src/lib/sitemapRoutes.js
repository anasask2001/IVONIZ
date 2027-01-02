import { execSync } from "node:child_process";
import { CLIENTS } from "@/lib/clients";
import { POSTS } from "@/lib/blog";
import { ARABIC_PAGES, alternatesFor } from "@/lib/arabic";

/* Single source for /sitemap.xml (src/app/sitemap.xml/route.js).
   Add a page here when you add it to the site. */

export const BASE_URL = "https://ivoniz.com";

/* lastmod = date of the last git commit that touched the page's source file,
   so Google only sees a new date when the page really changed. Falls back to
   the build time when git history isn't available. CI needs full history
   for this (actions/checkout with fetch-depth: 0). */
function lastModified(file) {
  try {
    const iso = execSync(`git log -1 --follow --format=%cI -- "${file}"`, { stdio: ["ignore", "pipe", "ignore"] })
      .toString()
      .trim();
    if (iso) return new Date(iso);
  } catch {}
  return new Date();
}

const routes = [
  { path: "/", file: "src/app/page.js", priority: 1.0, changeFrequency: "weekly" },
  { path: "/about", file: "src/components/AboutPageClient.jsx", priority: 0.8, changeFrequency: "monthly" },
  { path: "/works", file: "src/app/works/page.js", priority: 0.8, changeFrequency: "weekly" },
  { path: "/clients", priority: 0.75, changeFrequency: "monthly" },
  { path: "/contact", file: "src/components/ContactPageClient.jsx", priority: 0.7, changeFrequency: "monthly" },
  {
    path: "/about/founder",
    file: "src/components/FounderPageClient.jsx",
    priority: 0.5,
    changeFrequency: "monthly",
    images: [`${BASE_URL}/founder/founder-of-ivoniz.jpg`],
  },
  { path: "/digital-marketing", priority: 0.95, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services", priority: 0.95, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/local-seo-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/technical-seo-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/on-page-seo-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/off-page-seo-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/ecommerce-seo-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/seo-audit-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/seo-services/seo-services-dubai", priority: 0.85, changeFrequency: "monthly" },
  { path: "/digital-marketing/social-media-marketing", priority: 0.95, changeFrequency: "weekly" },
  { path: "/digital-marketing/social-media-marketing/instagram-marketing-services", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/social-media-marketing/social-media-management", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/social-media-marketing/social-media-advertising", priority: 0.9, changeFrequency: "weekly" },
  { path: "/digital-marketing/social-media-marketing/social-media-content-creation", priority: 0.9, changeFrequency: "weekly" },
  { path: "/website-development/best-website-development-company-in-calicut", priority: 0.95, changeFrequency: "weekly" },
  { path: "/website-development", priority: 0.95, changeFrequency: "weekly" },
  { path: "/website-development/ecommerce-website-development", priority: 0.9, changeFrequency: "weekly" },
  { path: "/website-development/ecommerce-website-development/woocommerce-website-development", priority: 0.85, changeFrequency: "weekly" },
  { path: "/website-development/wordpress-website-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/static-website-development", priority: 0.7, changeFrequency: "monthly" },
  { path: "/mobile-app-development", priority: 0.95, changeFrequency: "weekly" },
  { path: "/mobile-app-development/flutter-app-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mobile-app-development/ios-app-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mobile-app-development/android-app-development", priority: 0.9, changeFrequency: "monthly" },
  { path: "/mobile-app-development/native-app-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/mobile-app-development/app-development-cost-in-kerala", priority: 0.8, changeFrequency: "monthly" },
  { path: "/offshore-development-partner", priority: 0.9, changeFrequency: "monthly" },
  { path: "/software-development", priority: 0.9, changeFrequency: "monthly" },
  { path: "/software-development/erp-software-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/software-development/crm-software-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/software-development/billing-software-development", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/catalogue-website-development", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/web-portal-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/custom-website-vs-wordpress", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-development-cost-in-kerala", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/website-development-company-dubai", priority: 0.9, changeFrequency: "monthly" },
  { path: "/website-development/ecommerce-website-development/ecommerce-website-development-dubai", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/ecommerce-website-development/shopify-store-development-uae", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/arabic-website-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/hospital-website-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-development-company-in-malappuram", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/web-development-company-abu-dhabi", priority: 0.85, changeFrequency: "monthly" },
  { path: "/digital-marketing/seo-services/local-seo-dubai", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/real-estate-website-development", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-maintenance-services", priority: 0.8, changeFrequency: "monthly" },
  { path: "/ui-ux-design", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/web-application-development-dubai", priority: 0.85, changeFrequency: "monthly" },
  { path: "/digital-marketing/digital-marketing-agency-dubai", priority: 0.85, changeFrequency: "monthly" },
  { path: "/digital-marketing/google-ads-management", priority: 0.85, changeFrequency: "monthly" },
  { path: "/software-development/ai-chatbot-whatsapp-automation", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-development-company-qatar", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/web-development-company-uae", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-development-company-saudi-arabia", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-development-company-oman", priority: 0.85, changeFrequency: "monthly" },
  { path: "/website-development/website-redesign", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/website-redesign-dubai", priority: 0.8, changeFrequency: "monthly" },
  { path: "/website-development/wordpress-development-dubai", priority: 0.8, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.6, changeFrequency: "weekly", file: "src/lib/blog.js" },
  { path: "/company-information", priority: 0.3, changeFrequency: "yearly" },
  { path: "/cookie-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/data-protection", priority: 0.2, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.2, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/sitemap", priority: 0.3, changeFrequency: "monthly" },
  { path: "/refund-policy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

/* One case-study page per portfolio project (/works/<slug>). */
const projectRoutes = CLIENTS.map((c) => ({
  path: `/works/${c.slug}`,
  file: "src/lib/clients.js",
  priority: 0.6,
  changeFrequency: "monthly",
  images: [`${BASE_URL}${c.image}`],
}));

/* One entry per blog post (/blog/<slug>). */
const postRoutes = POSTS.map((p) => ({ path: `/blog/${p.slug}`, priority: 0.7, changeFrequency: "monthly" }));

/* Arabic pages (/ar…), listed in src/lib/arabic.js */
const arabicRoutes = ARABIC_PAGES.map((p) => ({ path: p.path, priority: 0.85, changeFrequency: "monthly" }));

export function sitemapEntries() {
  return [...routes, ...arabicRoutes, ...postRoutes, ...projectRoutes].map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified: lastModified(route.file || `src/app${route.path}/page.js`),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    /* hreflang: which page is the English and which the Arabic version */
    alternates: (alternatesFor(route.path) || []).map(([lang, path]) => [lang, `${BASE_URL}${path}`]),
    ...(route.images ? { images: route.images } : {}),
  }));
}
