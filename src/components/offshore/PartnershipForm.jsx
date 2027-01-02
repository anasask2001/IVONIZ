"use client";

import { useEffect, useRef, useState } from "react";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";
import { track } from "@/components/comparison/Interactive";
import { waLink, sentFrom, OPEN_SANS, GLASS } from "@/components/site/SiteUI";
import { getRecaptchaToken, recaptchaEnabled } from "@/lib/recaptcha";

/*
 * Partnership enquiry form for /offshore-development-partner.
 * "Send enquiry" emails the team through /contact-mail.php (Hostinger PHP, the
 * same handler as /contact); WhatsApp is the second button and the fallback if
 * the email can't be sent, so an enquiry is never lost.
 * GA4: generate_lead { lead_type: "offshore_partnership", channel, company_type, contract, country }.
 */
const COMPANY = ["Digital marketing agency", "Web design agency", "IT or software company", "Consultancy", "Other business"];
const COUNTRY = ["UAE", "Qatar", "Oman", "Saudi Arabia", "Another country"];
const SUPPORT = ["Websites", "E-commerce", "Custom software", "Mobile apps", "WordPress / Shopify", "SEO and marketing"];
const CONTRACT = ["6 months", "12 months", "Not sure yet"];

export default function PartnershipForm() {
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [support, setSupport] = useState([]);
  const [contract, setContract] = useState("");
  const [f, setF] = useState({ name: "", business: "", email: "", phone: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle → sending → sent | failed
  const shownAt = useRef(0);
  useEffect(() => { shownAt.current = Date.now(); }, []);

  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const toggle = (x) => setSupport((l) => (l.includes(x) ? l.filter((y) => y !== x) : [...l, x]));

  const answers = () => [
    f.business ? `Company: ${f.business}` : null,
    company ? `Company type: ${company}` : null,
    country ? `Country: ${country}` : null,
    support.length ? `Support needed: ${support.join(", ")}` : null,
    contract ? `Contract length: ${contract}` : null,
    f.message ? `Details: ${f.message}` : null,
  ].filter(Boolean);

  const whatsappText = () => [
    "Hi Ivoniz, I'd like to discuss a development partnership.",
    ...answers(),
    `Name: ${f.name}`,
    f.phone ? `Phone / WhatsApp: ${f.phone}` : null,
    f.email ? `Email: ${f.email}` : null,
    sentFrom(),
  ].filter(Boolean).join("\n");

  const lead = (channel) =>
    track("generate_lead", { lead_type: "offshore_partnership", channel, company_type: company || "not_selected", contract: contract || "not_selected", country: country || "not_selected", location: "partnership_form" });

  const sendWhatsApp = () => {
    if (f.name.trim().length < 2) {
      setError("Please add your name so we know who we're talking to.");
      return;
    }
    setError("");
    lead("whatsapp");
    window.open(waLink(whatsappText()), "_blank", "noopener,noreferrer");
  };

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    if (f.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(f.email.trim()) || !/^\+?[0-9 ()-]{6,25}$/.test(f.phone.trim())) {
      setError("Please add your name, a valid work email and a phone number with country code.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const recaptcha = await getRecaptchaToken("contact");
      const res = await fetch("/contact-mail.php", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          name: f.name.trim(), phone: f.phone.trim(), email: f.email.trim(), service: "Offshore partnership",
          location: country, message: answers().join("\n"), page: window.location.pathname,
          website: honeypot, t: String(shownAt.current), recaptcha,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "send failed");
      lead("form");
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return (
      <div role="status" className="p-6 sm:p-9" style={GLASS}>
        <p className="text-white text-[22px]" style={{ fontFamily: OPEN_SANS, fontWeight: 300 }}>Thank you, {f.name.trim().split(" ")[0]}. We have your enquiry.</p>
        <p className="mt-4 text-[15px] text-white/65 leading-relaxed">We&apos;ll read it and reply by email, phone or WhatsApp, usually within one working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={sendEmail} className="p-6 sm:p-9" style={GLASS} noValidate>
      <div className="grid gap-7">
        <Group label="What kind of company are you?"><Chips options={COMPANY} active={(o) => o === company} onPick={(o) => setCompany(o === company ? "" : o)} /></Group>
        <Group label="Where are you based?"><Chips options={COUNTRY} active={(o) => o === country} onPick={(o) => setCountry(o === country ? "" : o)} /></Group>
        <Group label="What support do you need? (choose any)"><Chips options={SUPPORT} active={(o) => support.includes(o)} onPick={toggle} /></Group>
        <Group label="Which contract length suits you?"><Chips options={CONTRACT} active={(o) => o === contract} onPick={(o) => setContract(o === contract ? "" : o)} /></Group>
        <div className="grid sm:grid-cols-2 gap-4">
          <Input id="op-name" label="Your name" required value={f.name} onChange={set("name")} autoComplete="name" />
          <Input id="op-business" label="Company name" value={f.business} onChange={set("business")} autoComplete="organization" />
          <Input id="op-email" label="Work email" required type="email" value={f.email} onChange={set("email")} autoComplete="email" />
          <Input id="op-phone" label="Phone / WhatsApp" required type="tel" value={f.phone} onChange={set("phone")} autoComplete="tel" placeholder="+971, +974, +968, +966 …" />
        </div>
        <div>
          <label htmlFor="op-message" className="block text-[13px] text-white/55 mb-2">About your projects (optional)</label>
          <textarea
            id="op-message" rows={3} value={f.message} onChange={set("message")}
            placeholder="The kind of projects you receive, and how many in a normal month."
            className="w-full rounded-2xl bg-white/5 border border-white/15 px-4 py-3 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
          />
        </div>
      </div>

      {/* honeypot: hidden from people, filled in by spam bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="op-website">Website</label>
        <input id="op-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      </div>

      <div className="mt-8 pt-7 border-t border-white/10">
        {error && <p role="alert" className="mb-4 text-[14px] text-[#ff8a8a]">{error}</p>}
        {status === "failed" && <p role="alert" className="mb-4 text-[14px] text-[#ff8a8a]">The form couldn&apos;t send just now. Your answers are still here: press the WhatsApp button to send them that way.</p>}
        <div className="flex flex-col sm:flex-row gap-3">
          <button type="submit" disabled={status === "sending"} className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-black text-[15px] font-medium hover:bg-white/85 transition-colors disabled:opacity-60">
            {status === "sending" ? "Sending…" : <>Discuss Your Partnership <FaArrowRight aria-hidden="true" className="text-[12px]" /></>}
          </button>
          <button type="button" onClick={sendWhatsApp} className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 text-white text-[15px] font-medium hover:bg-white hover:text-black transition-colors">
            <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
          </button>
        </div>
        <p className="mt-4 text-[13px] text-white/55 leading-relaxed">We usually reply within one working day. Sending this commits you to nothing.</p>
        {recaptchaEnabled() && (
          <p className="mt-2 text-[12px] leading-relaxed text-white/55">
            Protected by reCAPTCHA. Google&apos;s{" "}
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">Privacy Policy</a> and{" "}
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-white">Terms of Service</a> apply.
          </p>
        )}
      </div>
    </form>
  );
}

function Group({ label, children }) {
  return (
    <fieldset>
      <legend className="text-[13px] text-white/55 mb-3">{label}</legend>
      {children}
    </fieldset>
  );
}

function Chips({ options, active, onPick }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o} type="button" aria-pressed={active(o)} onClick={() => onPick(o)}
          className={`min-h-11 px-4 py-2.5 rounded-full text-[13.5px] border transition-colors duration-200 ${active(o) ? "bg-white text-black border-white" : "border-white/20 text-white/75 hover:border-white/50 hover:text-white"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

function Input({ id, label, required, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] text-white/55 mb-2">{label}{required && <span aria-hidden="true"> *</span>}</label>
      <input
        id={id} required={required} {...props}
        className="w-full h-12 rounded-full bg-white/5 border border-white/15 px-5 text-[15px] text-white placeholder:text-white/40 focus:outline-none focus:border-white/50"
        style={{ fontFamily: OPEN_SANS }}
      />
    </div>
  );
}
