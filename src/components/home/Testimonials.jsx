import { FiArrowUpRight } from "react-icons/fi";
import ReviewSlider from "@/components/home/ReviewSlider";
import { GOOGLE_REVIEWS, RATING } from "@/lib/googleReviews";
import { MAIN_OFFICE } from "@/lib/offices";

/* Homepage testimonials: the client video review (lib/clients.js) and real
   Google reviews (lib/googleReviews.js): video tile on the left, rating tile and
   auto slider on the right, all ending level. Same language as
   the other homepage sections: #f5f5f7 band, light display type with an
   outlined word, rounded white and black tiles. Every review is in the static HTML. */

const DISPLAY = { fontFamily: "var(--font-open-sans), 'Open Sans', sans-serif", fontWeight: 300, letterSpacing: "-0.035em", lineHeight: 1.04 };
const OUTLINE = { WebkitTextStroke: "1.3px rgba(0,0,0,0.45)", WebkitTextFillColor: "transparent", color: "transparent" };
const TILE = "rounded-[22px] border border-black/[0.06] bg-white";

function Stars({ count }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill={n <= count ? "#000" : "rgba(0,0,0,0.15)"}>
          <path d="M10 1l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L10 14.9 4.4 18.1l1.4-6.3L1 7.5l6.4-.6z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewTile({ r }) {
  return (
    <figure className={`m-0 h-full p-6 sm:p-8 flex flex-col ${TILE}`}>
      <Stars count={r.stars} />
      {r.text ? (
        <blockquote className="m-0 my-auto py-6 text-[17px] lg:text-[21px] text-black/80 leading-[1.5] tracking-[-0.01em] max-w-[760px]">{r.text}</blockquote>
      ) : (
        <p className="m-0 my-auto py-6 text-[17px] lg:text-[21px] text-black/60 leading-[1.5]">Left a rating without a comment.</p>
      )}
      <figcaption className="flex items-center gap-3">
        <span aria-hidden="true" className="w-10 h-10 rounded-full bg-black text-white text-[15px] font-semibold flex items-center justify-center shrink-0">
          {r.author.charAt(0).toUpperCase()}
        </span>
        <span>
          <span className="block text-[15px] font-semibold leading-tight">{r.author}</span>
          <span className="block mt-0.5 text-[13px] text-black/60">{r.project || "Google review"}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials({ client }) {
  const video = client?.review;
  return (
    <section id="reviews" className="group/reviews py-20 sm:py-28 lg:py-32 px-5 sm:px-6 lg:px-10 xl:px-16 bg-[#f5f5f7] text-black scroll-mt-20">
      <div className="mx-auto max-w-[1200px]">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="flex items-center justify-center gap-2.5 mb-5">
            <span className="text-[10px]" style={{ lineHeight: 1 }} aria-hidden="true">▶</span>
            <span className="text-[12px] sm:text-[11px] font-bold tracking-[0.22em] uppercase text-black/60">Testimonials</span>
          </div>
          <h2 className="m-0" style={{ ...DISPLAY, fontSize: "clamp(32px, calc(2vw + 20px), 52px)" }}>
            In their <span style={OUTLINE}>own words</span>
          </h2>
          <p className="mt-5 text-[16px] sm:text-[17px] text-black/60 leading-relaxed">
            A client on camera, and every review from our Google profile, exactly as it was written.
          </p>
        </div>

        <div className="grid md:grid-cols-[280px_minmax(0,1fr)] gap-4">
          {video && (
            <figure className={`m-0 p-2.5 flex flex-col ${TILE}`}>
              <video
                className="block w-full rounded-[14px] bg-black object-cover md:flex-1 md:min-h-0"
                style={{ aspectRatio: "9/16" }}
                src={`${video.video}#t=0.5`}
                controls
                playsInline
                preload="metadata"
                aria-label={`Video review from ${video.name}, ${video.org}`}
              />
              <figcaption className="px-4 pt-4 pb-3 flex items-center justify-between gap-4">
                <span>
                  <span className="block text-[15px] font-semibold leading-tight">{video.name}</span>
                  <span className="block mt-0.5 text-[13px] text-black/60">{video.org}</span>
                </span>
                <a
                  href={client.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit the ${video.org} website`}
                  className="w-11 h-11 rounded-full border border-black/15 flex items-center justify-center shrink-0 hover:bg-black hover:text-white transition-colors"
                >
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          )}

          <div className="flex flex-col gap-4 min-w-0">
            <a
              href={MAIN_OFFICE.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-[22px] bg-black text-white p-5 sm:px-7 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <span className="flex items-center gap-5">
                <span className="tabular-nums" style={{ ...DISPLAY, fontSize: "clamp(52px, 4.6vw, 68px)", lineHeight: 0.9 }}>{RATING.value}</span>
                <span className="text-[14px] sm:text-[15px] text-white/65 leading-snug">
                  out of 5, from {RATING.count} Google reviews
                  <br />
                  {RATING.asOf}
                </span>
              </span>
              <span className="inline-flex items-center gap-2 text-[15px] font-medium shrink-0">
                Read them on Google
                <FiArrowUpRight aria-hidden="true" className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </a>

            <ReviewSlider count={GOOGLE_REVIEWS.length}>
              {GOOGLE_REVIEWS.map((r) => (
                <li key={r.author} className="snap-start shrink-0 w-full">
                  <ReviewTile r={r} />
                </li>
              ))}
            </ReviewSlider>
          </div>
        </div>
      </div>
    </section>
  );
}
