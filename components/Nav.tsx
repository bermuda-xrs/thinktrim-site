import Link from "next/link";
import { Lang, t } from "@/lib/content";

export default function Nav({ lang }: { lang: Lang }) {
  const d = t(lang);
  const other = lang === "en" ? "ko" : "en";
  const link = "min-h-11 items-center px-2 text-sm text-muted hover:text-fg hidden md:inline-flex";
  return (
    <header className="sticky top-3 z-40 mx-3 mt-3 md:mx-auto md:w-full md:max-w-6xl">
      <nav aria-label="Main" className="glass flex items-center justify-between gap-2 px-4 py-2">
        <Link href={`/${lang}`} className="inline-flex min-h-11 items-center font-mono text-sm tracking-tight">ThinkTrim</Link>
        <div className="flex items-center gap-1">
          <a href={`/${lang}#how`} className={link}>{d.nav.how}</a>
          <a href={`/${lang}#tiers`} className={link}>{d.nav.tiers}</a>
          <a href={`/${lang}#service`} className={link}>{d.nav.service}</a>
          <a href={`/${lang}#faq`} className={link}>{d.nav.faq}</a>
          <Link href={`/${other}`} hrefLang={other} lang={other} className="inline-flex min-h-11 min-w-11 items-center justify-center font-mono text-xs text-muted hover:text-fg" aria-label={other === "ko" ? "KO 한국어" : "EN English"}>
            {other.toUpperCase()}
          </Link>
          <Link href={`/${lang}/request`} className="btn btn-solid whitespace-nowrap text-sm">{d.nav.request}</Link>
        </div>
      </nav>
    </header>
  );
}
