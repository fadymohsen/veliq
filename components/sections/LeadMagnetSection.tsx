"use client";

import { useEffect, useRef, useState } from "react";
import s from "./LeadMagnet.module.css";
import Link from "next/link";
import { COUNTRY_CODES, validatePhone, findCountryByCode } from "@/lib/country-codes";

const items = [
  ["Keyword rankings", "Where you rank for 20 searches that signal buying intent."],
  ["Technical issues", "Speed, mobile usability and pages Google can’t index."],
  ["Content gaps", "Questions your customers ask that your site doesn’t answer."],
  ["Competitor comparison", "How your domain authority compares with three close competitors."],
];

function CloseIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function AuditModal({ website, onClose }: { website: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({ name: "", email: "", countryCode: "EG", whatsapp: "", website, hp: "" });
  const [formLoadedAt] = useState(() => Date.now());
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    return () => node.close();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPhoneError("");

    const country = findCountryByCode(form.countryCode);
    if (country && !validatePhone(form.whatsapp, country)) {
      setPhoneError(`Enter ${country.minDigits === country.maxDigits ? country.minDigits : `${country.minDigits}-${country.maxDigits}`} digits for ${country.name}`);
      return;
    }

    setSending(true);
    setError("");
    try {
      const dialCode = country?.dial || "+20";
      const res = await fetch("/api/audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, whatsapp: `${dialCode} ${form.whatsapp}`, formLoadedAt }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSending(false);
    }
  }

  const inputStyle: React.CSSProperties = { borderColor: "rgb(40,40,40)" };

  return (
    <dialog ref={dialog} className={s.dialog} aria-label="Request a free SEO audit"
      onCancel={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="relative flex flex-col gap-5 p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-4 right-4 flex items-center justify-center rounded-full transition-colors hover:bg-white/5"
          style={{ width: 28, height: 28, color: "rgba(255,255,255,0.4)" }}
        >
          <CloseIcon />
        </button>

        {sent ? (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <div
              className="flex items-center justify-center rounded-full text-black"
              style={{ width: 56, height: 56, backgroundColor: "rgb(99,102,241)", fontSize: 24 }}
            >
              ✓
            </div>
            <h3 className="text-white" style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>
              Request received!
            </h3>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.55)", lineHeight: 1.6 }}>
              We&apos;ll send your custom SEO audit to {form.email} within 48 hours.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-1">
              <h3 className="text-white" style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-0.02em" }}>
                Get your free SEO audit
              </h3>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.5)" }}>
                Tell us where to send your custom report.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div style={{ display: "none" }} aria-hidden="true">
                <input
                  type="text"
                  name="hp_check_field"
                  value={form.hp}
                  onChange={(e) => setForm({ ...form, hp: e.target.value })}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="audit-name" className="para-14" style={{ color: "rgb(201,201,201)" }}>Full name</label>
                <input
                  type="text"
                  required
                  id="audit-name" placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-[rgb(20,20,20)] text-white rounded-[12px] px-4 py-3 text-sm outline-none border transition-colors"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgb(99,102,241)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgb(40,40,40)")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="audit-email" className="para-14" style={{ color: "rgb(201,201,201)" }}>Email</label>
                <input
                  type="email"
                  required
                  id="audit-email" placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-[rgb(20,20,20)] text-white rounded-[12px] px-4 py-3 text-sm outline-none border transition-colors"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgb(99,102,241)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgb(40,40,40)")}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="audit-phone" className="para-14" style={{ color: "rgb(201,201,201)" }}>WhatsApp number</label>
                <div className="flex gap-2">
                  <select aria-label="Country code"
                    value={form.countryCode}
                    onChange={(e) => { setForm({ ...form, countryCode: e.target.value }); setPhoneError(""); }}
                    className="bg-[rgb(20,20,20)] text-white rounded-[12px] px-2 py-3 text-sm outline-none border transition-colors shrink-0"
                    style={{ ...inputStyle, width: 120 }}
                    onFocus={(e) => (e.target.style.borderColor = "rgb(99,102,241)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgb(40,40,40)")}
                  >
                    {COUNTRY_CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.flag} {c.dial}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    required
                    id="audit-phone" placeholder="1035828728"
                    value={form.whatsapp}
                    onChange={(e) => { setForm({ ...form, whatsapp: e.target.value.replace(/[^\d]/g, "") }); setPhoneError(""); }}
                    className="bg-[rgb(20,20,20)] text-white rounded-[12px] px-4 py-3 text-sm outline-none border transition-colors flex-1 min-w-0"
                    style={phoneError ? { borderColor: "rgb(239,68,68)" } : inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = phoneError ? "rgb(239,68,68)" : "rgb(99,102,241)")}
                    onBlur={(e) => (e.target.style.borderColor = phoneError ? "rgb(239,68,68)" : "rgb(40,40,40)")}
                  />
                </div>
                {phoneError && (
                  <p className="text-xs" style={{ color: "rgb(239,68,68)", marginTop: 2 }}>{phoneError}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="audit-website" className="para-14" style={{ color: "rgb(201,201,201)" }}>Website link</label>
                <input
                  type="text"
                  required
                  id="audit-website" placeholder="https://yoursite.com"
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="bg-[rgb(20,20,20)] text-white rounded-[12px] px-4 py-3 text-sm outline-none border transition-colors"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = "rgb(99,102,241)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgb(40,40,40)")}
                />
              </div>

              {error && (
                <p className="text-sm rounded-[12px] px-4 py-3" style={{ backgroundColor: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", color: "rgb(239,68,68)" }}>
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full rounded-full text-white font-semibold transition-all hover:brightness-110 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
                style={{ backgroundColor: "rgb(99,102,241)", fontSize: 14, fontWeight: 600, padding: "13px 0" }}
              >
                {sending ? "Sending..." : "Request my free audit"}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}

export default function LeadMagnetSection() {
  const [website, setWebsite] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [error, setError] = useState("");

  function start(e: React.FormEvent) {
    e.preventDefault();
    const address = website.trim();
    try {
      const url = new URL(/^https?:\/\//i.test(address) ? address : "https://" + address);
      if (!url.hostname.includes(".") || url.username || url.password || /\s/.test(address)) throw new Error();
      setWebsite(url.href);
      setModalOpen(true);
    } catch {
      setError("Enter your website address, for example yoursite.com.");
    }
  }

  return (
    <section id="audit" className={s.audit} aria-labelledby="audit-title">
      <div className={s.offer}>
        <small>Free SEO audit</small>
        <h2 id="audit-title">Who’s getting <em>your clicks?</em></h2>
        <p>See where competitors outrank you on Google and what to fix first.</p>
        <form onSubmit={start} className={s.entry}>
          <label>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
              <circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>
            </svg>
            <input aria-label="Your website address" inputMode="url" autoComplete="url"
              required placeholder="yoursite.com" value={website} aria-invalid={!!error}
              onChange={e=>{setWebsite(e.target.value);setError("");}}/>
          </label>
          <button type="submit" aria-haspopup="dialog">Get my free audit <span>→</span></button>
        </form>
        {error && <div role="alert" className={s.error}>{error}</div>}
        <div className={s.note}>Free report by email within 48 hours</div>
        <Link href="/website-development-with-seo">Explore web development with SEO ↗</Link>
      </div>
      <div className={s.report}>
        <h3>Inside your report</h3>
        <ul>
          {items.map(([title,detail])=>(
            <li key={title}>
              <span aria-hidden="true">✓</span>
              <div><strong>{title}</strong><p>{detail}</p></div>
            </li>
          ))}
        </ul>
      </div>
      {modalOpen && <AuditModal website={website} onClose={()=>setModalOpen(false)}/>}
    </section>
  );
}
