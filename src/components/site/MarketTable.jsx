import { PAD, Label, Heading } from "@/components/site/SiteUI";

/* Light comparison table for country landing pages (passed as LandingPage `extra`). */
export default function MarketTable({ label, heading, intro, cols, rows, footer }) {
  return (
    <section className={`relative py-14 sm:py-24 ${PAD} bg-[#f8f8f8] text-black`}>
      <div className="mx-auto max-w-[1100px]">
        <Label dark={false}>{label}</Label>
        <Heading dark={false}>{heading}</Heading>
        {intro && <p className="mt-5 text-[16px] text-black/60 leading-relaxed max-w-[760px]">{intro}</p>}
        <div className="mt-8 overflow-x-auto rounded-2xl border border-black/10 bg-white">
          <table className="w-full min-w-[620px] text-start">
            <caption className="sr-only">{heading}</caption>
            <thead>
              <tr className="bg-black/[0.03]">
                {cols.map((c) => <th key={c} scope="col" className="text-start px-5 py-3.5 text-[11px] font-bold tracking-[0.18em] uppercase text-black/55">{c}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r[0]} className="border-t border-black/8 align-top">
                  <th scope="row" className="text-start px-5 py-4 font-medium text-[15px] text-black">{r[0]}</th>
                  {r.slice(1).map((v, i) => <td key={i} className="px-5 py-4 text-[15px] text-black/65">{v}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {footer && <p className="mt-6 text-[15px] text-black/60 leading-relaxed max-w-[760px]">{footer}</p>}
      </div>
    </section>
  );
}
