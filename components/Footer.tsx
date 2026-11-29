import Link from "next/link";
import { GITHUB, Lang, t } from "@/lib/content";

export default function Footer({ lang }: { lang: Lang }) {
  const f = t(lang).footer;
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
  return (
    <footer className="mx-3 mb-3 mt-24 md:mx-auto md:w-full md:max-w-5xl">
      <div className="glass grid gap-6 rounded-3xl p-6 text-sm md:grid-cols-3">
        <div>
          <p className="font-mono">ThinkTrim</p>
          <p className="mt-2 text-muted">{f.note}</p>
        </div>
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">{f.contact}</p>
          <p>{email ? <a className="underline underline-offset-4" href={`mailto:${email}`}>{email}</a> : f.todoEmail}</p>
          <p><a className="underline underline-offset-4" href={GITHUB}>GitHub</a></p>
          <p className="text-muted">{f.business}: {f.todoBiz}</p>
        </div>
        <ul className="space-y-2">
          <li><Link className="underline underline-offset-4" href={`/${lang}/privacy`}>{t(lang).legal.privacy.title}</Link></li>
          <li><Link className="underline underline-offset-4" href={`/${lang}/terms`}>{t(lang).legal.terms.title}</Link></li>
          <li><Link className="underline underline-offset-4" href={`/${lang}/refund`}>{t(lang).legal.refund.title}</Link></li>
        </ul>
      </div>
    </footer>
  );
}
