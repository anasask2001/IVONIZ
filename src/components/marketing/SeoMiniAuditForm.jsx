"use client";

import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { track } from "@/components/comparison/Interactive";
import { waLink, sentFrom, GLASS, OPEN_SANS } from "@/components/site/SiteUI";

/*
 * SEO audit request form (SEO Audit brief, #free-audit): website, main
 * service / keyword, target location, audit type, name, WhatsApp.
 * Static site: WhatsApp (primary) or email.
 * GA4: generate_lead { lead_type: "seo_audit", audit, target, channel, location }.
 */

const AUDIT = ["Free mini-audit", "Full SEO audit", "Not sure yet"];
const LOCATION = ["Kerala", "India", "UAE", "Other GCC", "Other"];
const EMAIL = "info@ivoniz.com";

export default function SeoMiniAuditForm() {
  const [audit, setAudit] = useState(AUDIT[0]);
  const [location, setLocation] = useState("");
  const [f, setF] = useState({ name: "", website: "", phone: "", keyword: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));

  const summary = () =>
    [
      audit === "Full SEO audit" ? `Hi Ivoniz, I'd like to book a full SEO audit.` : `Hi Ivoniz, I'd like a free SEO mini-audit.`,
      `Website: ${f.website}`,
      f.keyword.trim() ? `Main service / keyword: ${f.keyword.trim()}` : null,
      location ? `Target location: ${location}` : null,
      audit === "Not sure yet" ? `Audit type: not sure yet, please advise` : null,
      `Name: ${f.name}`,
      `WhatsApp: ${f.phone}`,
      sentFrom(),
    ]
      .filter(Boolean)
      .join("\n");

  const send = (channel) => (e) => {
    e.preventDefault();
    if (!f.name.trim() || !f.phone.trim() || !f.website.trim()) {
      setError("Please add your name, website and WhatsApp number.");
      return;
    }
    setError("");
    track("generate_lead", { lead_type: "seo_audit", audit, target: location, channel, location: "free_audit_form" });
    if (channel === "whatsapp") {
      window.open(waLink(summary()), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`${audit} – ${f.website}`)}&body=${encodeURIComponent(summary())}`;
    }
  };

  return (
    <form onSubmit={send("whatsapp")} className="p-6 sm:p-9" style={GLASS} noValidate>
      <div className="grid gap-7">
        <Group label="What would you like?"><Chips name="Audit type" options={AUDIT} value={audit} onPick={setAudit} /></Group>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <Input id="sa-website" label="Website" required type="url" value={f.website} onChange={set("website")} placeholder="https://" />
          </div>
          <div className="sm:col-span-2">
            <Input id="sa-keyword" label="Main service or keyword" value={f.keyword} onChange={set("keyword")} placeholder="e.g. dental clinic in Kozhikode" />
          </div>
          <Input id="sa-name" label="Name" required value={f.name} onChange={set("name")} autoComplete="name" />
          <Input id="sa-phone" label="WhatsApp number" required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+91 / +971 …" />
        </div>
        <Group label="Target location"><Chips name="Target location" options={LOCATION} value={location} onPick={setLocation} /></Group>
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        {error && <p role="alert" className="mb-4 text-[14px] text-[#ff8a8a]">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-[15px] font-medium hover:bg-white/85 transition-colors">
            <FaWhatsapp aria-hidden="true" /> {audit === "Full SEO audit" ? "Book My Audit" : "Get My Free Mini-Audit"}
          </button>
          <button type="button" onClick={send("email")} className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 text-white text-[15px] font-medium hover:bg-white hover:text-black transition-colors">
            <FaEnvelope aria-hidden="true" /> Send by email
          </button>
        </div>
        <p className="mt-4 text-[13px] text-white/55">We check your homepage and one key page and send you the top issues holding you back.</p>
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
