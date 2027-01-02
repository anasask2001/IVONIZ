"use client";

import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { track } from "@/components/comparison/Interactive";
import { waLink, sentFrom, GLASS, OPEN_SANS } from "@/components/site/SiteUI";

/*
 * Free ads review / campaign plan form (Social Media Advertising brief CTA):
 * running ads already? → account review; new → simple campaign plan.
 * Goal, platforms, business, market, name, WhatsApp. Static site: WhatsApp or email.
 * GA4: generate_lead { lead_type: "social_ads", stage, goal, platforms, market, channel }.
 */

const STAGE = ["Already running ads", "New to ads"];
const GOAL = ["Leads", "WhatsApp messages", "Calls", "Sales"];
const PLATFORMS = ["Facebook + Instagram", "LinkedIn", "YouTube", "Not sure"];
const MARKET = ["Kerala", "India", "UAE", "Other GCC"];
const EMAIL = "info@ivoniz.com";

export default function AdsReviewForm() {
  const [stage, setStage] = useState(STAGE[0]);
  const [goal, setGoal] = useState("");
  const [platform, setPlatform] = useState("");
  const [market, setMarket] = useState("");
  const [f, setF] = useState({ name: "", business: "", phone: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const review = stage === STAGE[0];

  const summary = () =>
    [
      review ? `Hi Ivoniz, I'd like a free review of my social media ads.` : `Hi Ivoniz, I'm new to ads and would like a free campaign plan.`,
      f.business.trim() ? `Business / page: ${f.business.trim()}` : null,
      goal ? `Goal: ${goal}` : null,
      platform ? `Platforms: ${platform}` : null,
      market ? `Main market: ${market}` : null,
      `Name: ${f.name}`,
      `WhatsApp: ${f.phone}`,
      sentFrom(),
    ]
      .filter(Boolean)
      .join("\n");

  const send = (channel) => (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.phone.trim()) {
      setError("Please add your name and WhatsApp number.");
      return;
    }
    setError("");
    track("generate_lead", { lead_type: "social_ads", stage: review ? "review" : "new", goal, platforms: platform, market, channel, location: "ads_review_form" });
    if (channel === "whatsapp") {
      window.open(waLink(summary()), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${review ? "Free ads review" : "Free campaign plan"} – ${f.business || f.name}`)}&body=${encodeURIComponent(summary())}`;
    }
  };

  return (
    <form onSubmit={send("whatsapp")} className="p-6 sm:p-9" style={GLASS} noValidate>
      <div className="grid gap-7">
        <Group label="Where are you now?"><Chips name="Ads experience" options={STAGE} value={stage} onPick={setStage} /></Group>
        <Group label="Main goal"><Chips name="Main goal" options={GOAL} value={goal} onPick={setGoal} /></Group>
        <Group label="Platforms"><Chips name="Platforms" options={PLATFORMS} value={platform} onPick={setPlatform} /></Group>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input id="ads-business" label="Business name or page" value={f.business} onChange={set("business")} placeholder="@yourbrand or business name" />
          </div>
          <Input id="ads-name" label="Name" required value={f.name} onChange={set("name")} autoComplete="name" />
          <Input id="ads-phone" label="WhatsApp number" required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91 / +971 …" />
        </div>
        <Group label="Main market"><Chips name="Main market" options={MARKET} value={market} onPick={setMarket} /></Group>
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        {error && <p role="alert" className="mb-4 text-[14px] text-[#ff8a8a]">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-[15px] font-medium hover:bg-white/85 transition-colors">
            <FaWhatsapp aria-hidden="true" /> {review ? "Get My Free Review" : "Get My Free Plan"}
          </button>
          <button type="button" onClick={send("email")} className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 text-white text-[15px] font-medium hover:bg-white hover:text-black transition-colors">
            <FaEnvelope aria-hidden="true" /> Send by email
          </button>
        </div>
        <p className="mt-4 text-[13px] text-white/55">
          {review ? "We review your account and show where you're losing money." : "We send a simple campaign plan for your business."}
        </p>
      </div>
    </form>
  );
}
function Group({ label, children }) {
  return (
    <fieldset>
      <legend className="text-[13px] text-white/60 mb-3">{label}</legend>
      {children}
    </fieldset>
  );
}

function Chips({ options, value, onPick, name }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onPick(o)}
            className={`min-h-11 px-4 py-2.5 rounded-full text-[13.5px] border transition-colors duration-200 ${
              on ? "bg-white text-black border-white" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"
            }`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

function Input({ id, label, required, srOnlyLabel, ...props }) {
  return (
    <div>
      <label htmlFor={id} className={srOnlyLabel ? "sr-only" : "block text-[13px] text-white/60 mb-2"}>
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={id}
        required={required}
        {...props}
        className="w-full h-12 rounded-full bg-white/5 border border-white/15 px-5 text-[15px] text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
        style={{ fontFamily: OPEN_SANS }}
      />
    </div>
  );
}
