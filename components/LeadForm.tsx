"use client";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";

type Kind = "driver" | "owner" | "investor" | "contact";
type Field = { name: string; label: string; options?: string[]; prompt?: string; type?: "tel" | "email" | "text" | "number"; auto?: string; hint?: string; optional?: boolean; area?: boolean; full?: boolean };

const fullName: Field = { name: "Full name", label: "Full name", auto: "name" };
const whatsapp: Field = { name: "WhatsApp", label: "WhatsApp number", type: "tel", auto: "tel", hint: "e.g. 055 123 4567" };
const email: Field = { name: "Email", label: "Email address", type: "email", auto: "email", optional: true };
const city: Field = { name: "City", label: "City", prompt: "Select a city", options: ["Accra", "Kumasi", "Other"] };
const message: Field = { name: "Message", label: "Message", optional: true, area: true, full: true, hint: "Tell us what you would like help with" };

/** Field names and order are the ones the live site already sends, so the team's WhatsApp messages do not change. */
const forms: Record<Kind, { submit: string; steps: Field[][] }> = {
  driver: { submit: "Continue on WhatsApp", steps: [
    [whatsapp, city,
      { name: "Vehicle access", label: "Vehicle access", prompt: "Select one", options: ["I own a car", "I have access to a car", "I need a vehicle partner"] },
      { name: "Licence class", label: "Licence class", prompt: "Select your class", options: ["Class B", "Class C", "Class D", "Other / not sure"] }],
    [fullName, email, message],
  ] },
  owner: { submit: "Discuss my vehicle", steps: [[fullName, whatsapp, email, city,
    { name: "Vehicles", label: "Number of vehicles", prompt: "Select one", options: ["1 vehicle", "2–5 vehicles", "6+ vehicles"] },
    { name: "Vehicle year", label: "Vehicle year", type: "number", hint: "e.g. 2021" }, message]] },
  investor: { submit: "Discuss an investment", steps: [[fullName, whatsapp, email, city,
    { name: "Interest", label: "Partnership interest", prompt: "Select one", options: ["Provide a vehicle", "Build a small fleet", "Corporate mobility partnership", "General investment enquiry"] },
    { name: "Timeframe", label: "Preferred starting timeframe", prompt: "Select one", options: ["Within 30 days", "1–3 months", "3+ months", "Just researching"] }, message]] },
  contact: { submit: "Send on WhatsApp", steps: [[fullName, whatsapp, email, city,
    { name: "Topic", label: "Enquiry type", prompt: "Select a topic", full: true, options: ["Driver registration", "Vehicle partnership", "Rider support", "Investment or corporate partnership", "General enquiry"] }, message]] },
};

/** Ghana numbers in local or 233 form, or any full international number starting with +. */
export function phoneOk(raw: string) {
  const n = raw.replace(/[\s().-]/g, "");
  if (/^(\+|00)?233/.test(n)) return /^(\+|00)?233[235]\d{8}$/.test(n);
  return /^0[235]\d{8}$/.test(n) || /^\+[1-9]\d{7,14}$/.test(n);
}

function check(f: Field, raw: string): string {
  const v = raw.trim();
  if (!v) return f.optional ? "" : f.options ? `Choose an option for “${f.label.toLowerCase()}”.` : `Enter your ${f.name === "WhatsApp" ? "WhatsApp number" : f.label.toLowerCase()}.`;
  if (f.type === "tel" && !phoneOk(v)) return "Enter a 10-digit Ghana number like 055 123 4567, or a full number starting with +.";
  if (f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter an email address like ama@example.com.";
  if (f.type === "number" && (!/^\d{4}$/.test(v) || +v < 1980 || +v > new Date().getFullYear() + 1)) return "Enter the year as four digits, like 2021.";
  return "";
}

export function LeadForm({ type }: { type: Kind }) {
  const { steps, submit } = forms[type];
  const uid = useId();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [agreed, setAgreed] = useState(false);
  const [sentLink, setSentLink] = useState("");
  const progress = useRef<HTMLParagraphElement>(null);
  const moved = useRef(false);
  const last = step === steps.length - 1;
  const id = (name: string) => `${uid}-${name.replace(/\W/g, "")}`;

  useEffect(() => { if (moved.current) progress.current?.focus(); }, [step]);

  const set = (f: Field, v: string) => {
    setValues((o) => ({ ...o, [f.name]: v }));
    setSentLink("");
    if (errors[f.name]) setErrors((o) => ({ ...o, [f.name]: check(f, v) }));
  };
  const go = (n: number) => { moved.current = true; setStep(n); };

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found: Record<string, string> = {};
    for (const f of steps[step]) { const m = check(f, values[f.name] ?? ""); if (m) found[f.name] = m; }
    if (last && !agreed) found.consent = "Tick the box so we can contact you.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) { document.getElementById(id(first))?.focus(); return; }
    if (!last) { go(step + 1); return; }
    const lines = [`Excel57 ${type} enquiry`];
    for (const f of steps.flat()) { const v = values[f.name]?.trim(); if (v) lines.push(`${f.name}: ${v}`); }
    const link = `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setSentLink(link);
    window.open(link, "_blank", "noopener,noreferrer");
  }

  const errorLine = (name: string) => errors[name] ? <p className="error" id={`${id(name)}-e`}>{errors[name]}</p> : null;

  return (
    <form onSubmit={onSubmit} noValidate>
      {steps.length > 1 && <p className="form-progress" ref={progress} tabIndex={-1}>Step {step + 1} of {steps.length}: {step === 0 ? "the essentials. No documents needed yet." : "your name and consent."}</p>}
      {step > 0 && (
        <dl className="given">{steps[0].map((f) => <div key={f.name}><dt>{f.label}</dt><dd>{values[f.name]}</dd></div>)}</dl>
      )}
      <div className="form-grid">
        {steps[step].map((f) => {
          const common = {
            id: id(f.name), name: f.name, value: values[f.name] ?? "", required: !f.optional,
            "aria-invalid": errors[f.name] ? true : undefined, "aria-describedby": errors[f.name] ? `${id(f.name)}-e` : undefined,
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => set(f, e.target.value),
            onBlur: () => { const v = values[f.name] ?? ""; if (v) setErrors((o) => ({ ...o, [f.name]: check(f, v) })); },
          };
          return (
            <div key={f.name} className={f.full ? "field full" : "field"}>
              <label htmlFor={common.id}>{f.label}{f.optional && <span> (optional)</span>}</label>
              {f.options ? (
                <select {...common}><option value="" disabled>{f.prompt}</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
              ) : f.area ? <textarea {...common} rows={4} placeholder={f.hint} />
                : <input {...common} type={f.type === "number" ? "text" : f.type ?? "text"} inputMode={f.type === "number" ? "numeric" : undefined} autoComplete={f.auto ?? "off"} placeholder={f.hint} />}
              {errorLine(f.name)}
            </div>
          );
        })}
      </div>
      {last && (
        <div className="consent">
          <label htmlFor={id("consent")}>
            <input type="checkbox" id={id("consent")} checked={agreed} required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? `${id("consent")}-e` : undefined}
              onChange={(e) => { setAgreed(e.target.checked); if (e.target.checked) setErrors((o) => ({ ...o, consent: "" })); }} />
            <span>I agree that Excel57 may contact me about this enquiry.</span>
          </label>
          {errorLine("consent")}
        </div>
      )}
      <div className="form-actions">
        <button type="submit" className="button">{last ? submit : "Continue"}</button>
        {step > 0 && <button type="button" className="button outline" onClick={() => { setErrors({}); setSentLink(""); go(step - 1); }}>Back</button>}
      </div>
      <p className="form-status" role="status">
        {sentLink && <>WhatsApp should now be open with your message. Check it, then tap send. Nothing opened? <a href={sentLink} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>.</>}
      </p>
    </form>
  );
}
