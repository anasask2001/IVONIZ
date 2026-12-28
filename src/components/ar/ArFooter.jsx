import Link from "next/link";
import { OFFICES } from "@/lib/offices";
import { ARABIC_PAGES } from "@/lib/arabic";

/* Service pages only: country pages stay out of the footer, as on the English site. */
const FOOTER_PAGES = ["/ar", "/ar/ecommerce-website-development", "/ar/arabic-website-development"];
const linkCls = "inline-flex items-center min-h-11 text-[15px] text-black/60 hover:text-black transition-colors";
const headCls = "text-[14px] font-semibold text-black/80 mb-2";

export default function ArFooter() {
  return (
    <footer className="bg-white text-black border-t border-black/[0.07] px-4 sm:px-6 lg:px-10 xl:px-16 pt-12 sm:pt-16 pb-24 lg:pb-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">
          <div>
            <p className="text-[19px] font-bold"><bdi>IVONIZ</bdi></p>
            <p className="mt-3 text-[15px] text-black/60 leading-relaxed">نصمّم ونطوّر المواقع والمتاجر الإلكترونية لشركات الخليج من مكتبنا في كوزيكود، الهند.</p>
          </div>
          <div>
            <p className={headCls}>صفحاتنا بالعربية</p>
            <ul>
              {ARABIC_PAGES.filter((p) => FOOTER_PAGES.includes(p.path)).map((p) => (
                <li key={p.path}><Link href={p.path} className={linkCls}>{p.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headCls}>بالإنجليزية</p>
            <ul>
              <li><Link href="/works" hrefLang="en" className={linkCls}>أعمالنا</Link></li>
              <li><Link href="/about" hrefLang="en" className={linkCls}>من نحن</Link></li>
              <li><Link href="/privacy" hrefLang="en" className={linkCls}>سياسة الخصوصية</Link></li>
              <li><Link href="/terms" hrefLang="en" className={linkCls}>الشروط</Link></li>
              <li><Link href="/company-information" hrefLang="en" className={linkCls}>معلومات الشركة</Link></li>
              <li><Link href="/sitemap" hrefLang="en" className={linkCls}>خريطة الموقع</Link></li>
            </ul>
          </div>
          <div>
            <p className={headCls}>تواصل معنا</p>
            <a href="tel:+919645760023" className={linkCls}><bdi dir="ltr">+91 96457 60023</bdi></a><br />
            <a href="mailto:info@ivoniz.com" className={linkCls}><bdi dir="ltr">info@ivoniz.com</bdi></a>
            {OFFICES.map((o) => (
              <div key={o.id} className="mt-3">
                <p className="text-[13px] text-black/55">{o.id === "main" ? "المكتب المسجل" : "مساحة عمل إضافية"}</p>
                <address dir="ltr" lang="en" className="not-italic text-end text-[14px] text-black/60 leading-relaxed">
                  {o.lines.map((l) => <span key={l} className="block">{l}</span>)}
                </address>
              </div>
            ))}
          </div>
        </div>
        <p className="border-t border-black/[0.07] pt-6 text-[14px] text-black/60">© {new Date().getFullYear()} <bdi>Ivoniz LLP</bdi>. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
}
