import Link from "next/link";
import { Lang, t } from "@/lib/content";

export default function Nav({ lang }: { lang: Lang }) {
  const d = t(lang);
  const other = lang === "en" ? "ko" : "en";
  const link = "px-2 py-2 text-sm text-muted hover:text-fg hidden md:inline";
  return (
    <header className="sticky top-3 z-40 mx-3 mt-3 md:mx-auto md:w-full md:max-w-5xl">
      <nav aria-label="Main" className="glass flex items-center justify-between gap-2 rounded-full px-4 py-2">
        <Link href={`/${lang}`} className="font-mono text-sm tracking-tight">ThinkTrim</Link>
        <div className="flex items-center gap-1">
          <a href={`/${lang}#how`} className={link}>{d.nav.how}</a>
          <a href={`/${lang}#tiers`} className={link}>{d.nav.tiers}</a>
          <a href={`/${lang}#service`} className={link}>{d.nav.service}</a>
          <a href={`/${lang}#faq`} className={link}>{d.nav.faq}</a>
          <Link href={`/${other}`} hrefLang={other} lang={other} className="px-3 py-2 font-mono text-xs text-muted hover:text-fg" aria-label={other === "ko" ? "한국어" : "English"}>
            {other.toUpperCase()}
          </Link>
          <Link href={`/${lang}/request`} className="btn btn-solid text-sm">{d.nav.request}</Link>
        </div>
      </nav>
    </header>
  );
}
