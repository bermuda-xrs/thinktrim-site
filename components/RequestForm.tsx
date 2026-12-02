"use client";
import { useState } from "react";
import type { Lang } from "@/lib/content";
import { t } from "@/lib/content";

type Status = "idle" | "sending" | "ok" | "err" | "rate" | "invalid";

export default function RequestForm({ lang }: { lang: Lang }) {
  const f = t(lang).form;
  const [status, setStatus] = useState<Status>("idle");
  const [bad, setBad] = useState<string[]>([]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setBad([]);
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    body.rights = fd.get("rights") ? "yes" : "";
    body.consent = fd.get("consent") ? "yes" : "";
    try {
      const r = await fetch("/api/request", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
      });
      if (r.ok) return setStatus("ok");
      if (r.status === 429) return setStatus("rate");
      if (r.status === 400) {
        setBad((await r.json()).fields ?? []);
        return setStatus("invalid");
      }
      setStatus("err");
    } catch {
      setStatus("err");
    }
  }

  if (status === "ok")
    return <p role="status" className="glass p-6">{f.ok}</p>;

  const inv = (n: string) => (bad.includes(n) ? true : undefined);
  const Field = ({ n, label, children }: { n: string; label: string; children: React.ReactNode }) => (
    <div>
      <label htmlFor={n} className="mb-1 block text-sm">{label}</label>
      {children}
    </div>
  );

  return (
    <form onSubmit={onSubmit} className="glass space-y-5 p-6 md:p-8" noValidate>
      {/* honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <Field n="name" label={f.name}><input id="name" name="name" required maxLength={100} autoComplete="name" className="field" aria-invalid={inv("name")} /></Field>
        <Field n="email" label={f.email}><input id="email" name="email" type="email" required maxLength={200} autoComplete="email" className="field" aria-invalid={inv("email")} /></Field>
        <Field n="model" label={f.model}><input id="model" name="model" required maxLength={150} className="field" aria-invalid={inv("model")} /></Field>
        <Field n="modelUrl" label={f.modelUrl}><input id="modelUrl" name="modelUrl" type="url" required maxLength={300} placeholder="https://" className="field" aria-invalid={inv("modelUrl")} /></Field>
        <Field n="size" label={f.size}>
          <select id="size" name="size" required className="field" defaultValue="27B" aria-invalid={inv("size")}>
            {f.sizeOpts.map((o) => <option key={o.v} value={o.v}>{o.l}</option>)}
          </select>
        </Field>
      </div>
      <Field n="useCase" label={f.useCase}><textarea id="useCase" name="useCase" required rows={3} maxLength={1500} className="field" aria-invalid={inv("useCase")} /></Field>
      <Field n="message" label={f.message}><textarea id="message" name="message" rows={4} maxLength={3000} className="field" /></Field>
      <label className="flex items-start gap-3 text-sm">
        <input type="checkbox" name="rights" required className="mt-1 h-5 w-5 accent-white" aria-invalid={inv("rights")} />
        <span>{f.rights}</span>
      </label>
      <div>
        <label className="flex items-start gap-3 text-sm">
          <input type="checkbox" name="consent" required className="mt-1 h-5 w-5 accent-white" aria-invalid={inv("consent")} aria-describedby="consent-detail" />
          <span>{f.consent}</span>
        </label>
        <p id="consent-detail" className="mt-2 pl-8 text-sm text-muted">
          {f.consentDetail}{" "}
          <a className="text-fg underline underline-offset-4" href={`/${lang}/privacy`} target="_blank">{f.consentLink}</a>
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={status === "sending"} className="btn btn-solid disabled:opacity-60">
          {status === "sending" ? f.sending : f.submit}
        </button>
        <p role="alert" className="text-sm">
          {status === "err" && f.err}
          {status === "rate" && f.rate}
          {status === "invalid" && f.invalid}
        </p>
      </div>
    </form>
  );
}
