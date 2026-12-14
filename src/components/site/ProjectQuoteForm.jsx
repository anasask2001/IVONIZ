"use client";

import { useState } from "react";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { track } from "@/components/comparison/Interactive";
import { waLink, OPEN_SANS, GLASS } from "@/components/site/SiteUI";

/*
 * Shared project enquiry form for service pages (website hub, Calicut page,
 * ecommerce). Static site, so no server: the visitor sends the enquiry by
 * WhatsApp (primary) or email. Each page passes its own project types and
 * places, so the questions match what that page sells.
 * GA4: generate_lead { lead_type, channel, project, place, timing, location }.
 *
 * Country pages also pass `country` (e.g. "Oman"). Then nothing is pre-selected,
 * the visitor must pick a location, and the message and GA4 event carry the
 * country and page. A place starting "Outside" is not counted as that country.
 */

/* Arabic options keep an English id, so GA4 and the message stay readable for the team. */
const TIMING = {
  en: ["Within a month", "1–3 months", "Just comparing options"],
  ar: [{ id: "Within a month", label: "خلال شهر" }, { id: "1–3 months", label: "من شهر إلى 3 أشهر" }, { id: "Just comparing options", label: "أقارن الخيارات حاليًا" }],
};
const STR = {
  en: {
    where: "Where is your business?", when: "When do you want to start? (optional)",
    name: "Name", phone: "Phone / WhatsApp (with country code)", email: "Email", site: "Current website (optional)", details: "Details (optional)",
    errPlace: "Please choose where your business is.", errContact: "Please add your name and a phone number or email so we can reply.",
    wa: "Send on WhatsApp", mail: "Send by email",
    note: "Your details go straight to our team. We reply with questions about scope, then a fixed written quote.",
    noteStrict: "This opens WhatsApp or your email app with your details filled in. Press send there to reach us.",
  },
  ar: {
    where: "أين يقع نشاطك التجاري؟", when: "متى تريد البدء؟ (اختياري)",
    name: "الاسم", phone: "الهاتف / واتساب (مع رمز الدولة)", email: "البريد الإلكتروني", site: "الموقع الحالي (اختياري)", details: "تفاصيل إضافية (اختياري)",
    errPlace: "اختر موقع نشاطك التجاري من فضلك.", errContact: "أضف اسمك ورقم هاتف أو بريدًا إلكترونيًا حتى نتمكن من الرد عليك.",
    wa: "إرسال عبر واتساب", mail: "إرسال بالبريد الإلكتروني",
    noteStrict: "سيُفتح واتساب أو تطبيق البريد لديك وفيه بياناتك جاهزة. اضغط «إرسال» هناك لتصلنا رسالتك.",
  },
};
const EMAIL = "info@ivoniz.com";

export default function ProjectQuoteForm({
  types,                 // [{ id, label }]
  places,                // ["Calicut / Kozhikode", ...]
  subject = "website",   // used in the message: "I'd like a quote for a <subject>"
  leadType = "website_quote",
  location,              // GA4 location, e.g. "calicut_quote_form"
  idPrefix = "pq",
  messageHint = "Tell us about your business and what the website needs to do.",
  question = "What do you need?",
  country,               // country pages only, see above
  phonePlaceholder = "+91 or +971 …",
  requirePlace = false,  // like `country`, for pages that serve several countries
  lang = "en",
}) {
  const s = STR[lang];
  const strict = Boolean(country || requirePlace);
  const text = (list, id) => list.map((o) => (typeof o === "string" ? { id: o, label: o } : o)).find((o) => o.id === id)?.label;
  const [type, setType] = useState(strict ? "" : types[0].id);
  const [place, setPlace] = useState(strict ? "" : places[0]);
  const [timing, setTiming] = useState("");
  const [f, setF] = useState({ name: "", phone: "", email: "", url: "", message: "" });
  const [error, setError] = useState("");
  const set = (k) => (e) => setF((prev) => ({ ...prev, [k]: e.target.value }));
  const typeLabel = types.find((t) => t.id === type)?.label || "Not selected";
  const inCountry = place.startsWith("Outside") ? place : country || (requirePlace ? place : undefined);

  /* Arabic visitors get an Arabic message; English labels follow in brackets
     because the team reading it works in English. */
  const summaryAr = () =>
    [
      `مرحبًا Ivoniz، أرغب في عرض سعر: ${subject}.`,
      `المشروع (Project): ${type ? `${typeLabel} (${type})` : "لم يُحدد (not selected)"}`,
      `الموقع (Location): ${text(places, place)} (${place})`,
      country ? `الدولة (Country): ${inCountry}` : null,
      timing ? `موعد البدء (Timing): ${text(TIMING.ar, timing)} (${timing})` : null,
      f.url ? `الموقع الحالي (Website): ${f.url}` : null,
      `الاسم (Name): ${f.name}`,
      f.phone ? `الهاتف (Phone): ${f.phone}` : null,
      f.email ? `البريد (Email): ${f.email}` : null,
      f.message ? `التفاصيل (Details): ${f.message}` : null,
      `Sent from: ivoniz.com${window.location.pathname}`,
    ].filter(Boolean).join("\n");

  const summary = () => lang === "ar" ? summaryAr() :
    [
      `Hi Ivoniz, I'd like a quote for a ${subject}.`,
      `Project: ${typeLabel}`,
      `Business location: ${place}`,
      country ? `Country: ${inCountry}` : null,
      timing ? `Timing: ${timing}` : null,
      f.url ? `Current website: ${f.url}` : null,
      `Name: ${f.name}`,
      f.phone ? `Phone / WhatsApp: ${f.phone}` : null,
      f.email ? `Email: ${f.email}` : null,
      f.message ? `Details: ${f.message}` : null,
      country ? `Sent from: ivoniz.com${window.location.pathname}` : null,
    ].filter(Boolean).join("\n");

  const send = (channel) => (e) => {
    e.preventDefault();
    if (strict && !place) {
      setError(s.errPlace);
      return;
    }
    if (!f.name.trim() || (!f.phone.trim() && !f.email.trim())) {
      setError(s.errContact);
      return;
    }
    setError("");
    track("generate_lead", { lead_type: leadType, channel, project: type || "not_selected", place, timing, location, ...(strict && { country: inCountry }), ...(lang !== "en" && { form_lang: lang }) });
    if (channel === "whatsapp") {
      window.open(waLink(summary()), "_blank", "noopener,noreferrer");
    } else {
      const subj = strict ? `Website enquiry (${inCountry}) – ${f.name}` : `${typeLabel} enquiry – ${f.name}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(summary())}`;
    }
  };

  return (
    <form onSubmit={send("whatsapp")} className="p-6 sm:p-9" style={GLASS} noValidate>
      <div className="grid gap-7">
        <Field label={question}><Choice name="Project" label={question} options={types} value={type} onChange={setType} /></Field>
        <Field label={strict ? `${s.where} *` : s.where}><Choice name="Business location" label={s.where} options={places} value={place} onChange={setPlace} /></Field>
        <Field label={s.when}><Choice name="Timing" label={s.when} options={TIMING[lang]} value={timing} onChange={setTiming} /></Field>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input id={`${idPrefix}-name`} label={s.name} required value={f.name} onChange={set("name")} autoComplete="name" />
          <Input id={`${idPrefix}-phone`} label={s.phone} type="tel" dir="ltr" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder={phonePlaceholder} />
          <Input id={`${idPrefix}-email`} label={s.email} type="email" dir="ltr" value={f.email} onChange={set("email")} autoComplete="email" />
          <Input id={`${idPrefix}-url`} label={s.site} type="url" dir="ltr" value={f.url} onChange={set("url")} placeholder="https://" />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-message`} className="block text-[13px] text-white/55 mb-2">{s.details}</label>
          <textarea
            id={`${idPrefix}-message`}
            rows={3}
            value={f.message}
            onChange={set("message")}
            placeholder={messageHint}
            className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-[15px] text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
          />
        </div>
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        {error && <p role="alert" className="mb-4 text-[14px] text-[#ff8a8a]">{error}</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-[15px] font-medium hover:bg-white/85 transition-colors">
            <FaWhatsapp aria-hidden="true" /> {s.wa}
          </button>
          <button type="button" onClick={send("email")} className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 text-white text-[15px] font-medium hover:bg-white hover:text-black transition-colors">
            <FaEnvelope aria-hidden="true" /> {s.mail}
          </button>
        </div>
        <p className="mt-4 text-[13px] text-white/55">
          {strict ? s.noteStrict : s.note}
        </p>
      </div>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <fieldset>
      <legend className="text-[13px] text-white/55 mb-3">{label}</legend>
      {children}
    </fieldset>
  );
}

function Choice({ options, value, onChange, name, label: groupLabel }) {
  return (
    <div role="radiogroup" aria-label={groupLabel || name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const id = typeof o === "string" ? o : o.id;
        const label = typeof o === "string" ? o : o.label;
        const active = value === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(active && name.startsWith("Timing") ? "" : id)}
            className={`min-h-11 px-4 py-2.5 rounded-full text-[13.5px] border transition-colors duration-200 ${
              active ? "bg-white text-black border-white" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Input({ id, label, required, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] text-white/55 mb-2">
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
