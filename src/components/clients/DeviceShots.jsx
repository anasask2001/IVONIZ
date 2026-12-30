import Image from "next/image";

/* A client's live site shown on a laptop, a tablet and a phone (clients.js →
   devices), drawn as one overlapping mockup. Every position and size is a
   percentage of the stage width, so it scales the same on every screen. */

const BEZEL = "bg-[#111] ring-1 ring-white/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)]";

function Screen({ shot, alt, sizes, className = "" }) {
  return (
    <div className={`relative overflow-hidden bg-black ${className}`} style={{ aspectRatio: `${shot.w}/${shot.h}` }}>
      <Image src={shot.src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
    </div>
  );
}

export default function DeviceShots({ devices, title }) {
  const { laptop, tablet, mobile } = devices;
  return (
    <figure className="m-0">
      <figcaption className="text-[11px] font-bold tracking-[0.2em] uppercase text-white/60">
        The live site on laptop, tablet and mobile
      </figcaption>

      <div className="relative mt-6" style={{ aspectRatio: "100/56" }}>
        {/* soft light behind the devices */}
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full blur-3xl opacity-60"
          style={{ background: "radial-gradient(closest-side, rgba(255,255,255,0.14), transparent)" }}
        />

        {/* Laptop: screen in a bezel, then the base */}
        <div className="absolute left-0 top-0 w-[80%]">
          <div className={`rounded-t-[1.6vw] md:rounded-t-[14px] p-[1.4%] pb-[1.8%] ${BEZEL}`}>
            <Screen shot={laptop} alt={`${title} website on a laptop`} sizes="(max-width: 768px) 80vw, 720px" className="rounded-[3px]" />
          </div>
          <div aria-hidden="true" className="relative -mx-[5%] h-[clamp(8px,1.4vw,16px)] rounded-b-[14px] ring-1 ring-white/10" style={{ background: "linear-gradient(#3a3a3a, #161616)" }}>
            <span className="absolute left-1/2 top-0 -translate-x-1/2 h-[40%] w-[14%] rounded-b-md bg-black/50" />
          </div>
        </div>

        {/* Tablet, landscape, overlapping the laptop's lower right */}
        <div className={`absolute right-[11%] bottom-[2%] w-[38%] rounded-[clamp(8px,1.6vw,18px)] p-[1.6%] ${BEZEL}`}>
          <Screen shot={tablet} alt={`${title} website on a tablet`} sizes="(max-width: 768px) 40vw, 340px" className="rounded-[clamp(3px,0.6vw,8px)]" />
        </div>

        {/* Phone, at the front */}
        <div className={`absolute right-0 bottom-0 w-[16.5%] rounded-[clamp(10px,2.2vw,26px)] p-[1.1%] ${BEZEL}`}>
          <span aria-hidden="true" className="absolute left-1/2 top-[2.2%] z-10 h-[1.6%] w-[28%] -translate-x-1/2 rounded-full bg-black" />
          <Screen shot={mobile} alt={`${title} website on a mobile phone`} sizes="(max-width: 768px) 20vw, 160px" className="rounded-[clamp(8px,1.8vw,22px)]" />
        </div>
      </div>
    </figure>
  );
}
