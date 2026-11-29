import Link from "next/link";
import { notFound } from "next/navigation";
import { GITHUB, isLang, t } from "@/lib/content";

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="font-mono text-xs uppercase tracking-widest text-muted">{children}</p>
);
const H2 = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight md:text-4xl">{children}</h2>
);
const Section = ({ id, children }: { id?: string; children: React.ReactNode }) => (
  <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-24 px-4 py-16 md:py-24">{children}</section>
);

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  return (
    <>
      <section className="mx-auto w-full max-w-5xl px-4 pb-8 pt-20 md:pt-32">
        <span className="glass inline-block rounded-full px-3 py-1 font-mono text-xs">{d.badge}</span>
        <h1 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tight md:text-7xl">{d.hero.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">{d.hero.sub}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/${lang}/request`} className="btn btn-solid">{d.hero.cta}</Link>
          <a href={GITHUB} className="btn glass">{d.hero.gh}</a>
        </div>
      </section>

      <Section>
        <Label>{d.problem.label}</Label>
        <H2>{d.problem.title}</H2>
        <p className="mt-5 max-w-2xl text-muted">{d.problem.body}</p>
      </Section>

      <Section id="how">
        <Label>{d.how.label}</Label>
        <H2>{d.how.title}</H2>
        <ol className="mt-8 grid gap-4 md:grid-cols-4">
          {d.how.steps.map((s, i) => (
            <li key={s.t} className="glass rounded-2xl p-5">
              <p className="font-mono text-xs text-muted">0{i + 1}</p>
              <h3 className="mt-3 font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-2xl border-l border-white/30 pl-4 text-sm">{d.how.note}</p>
      </Section>

      <Section id="tiers">
        <Label>{d.tiers.label}</Label>
        <H2>{d.tiers.title}</H2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {d.tiers.items.map((x) => (
            <div key={x.name} className="glass rounded-2xl p-6">
              <p className="font-mono text-xs text-muted">{x.tag}</p>
              <h3 className="mt-2 text-2xl font-semibold">{x.name}</h3>
              <p className="mt-3 text-sm text-muted">{x.d}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="glass rounded-3xl p-8 md:p-12">
          <Label>{d.endless.label}</Label>
          <H2>{d.endless.title}</H2>
          <p className="mt-5 max-w-2xl text-muted">{d.endless.body}</p>
        </div>
      </Section>

      <Section id="service">
        <Label>{d.service.label}</Label>
        <H2>{d.service.title}</H2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold">{d.service.sendTitle}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{d.service.send.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="glass rounded-2xl p-6">
            <h3 className="font-semibold">{d.service.getTitle}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-muted">{d.service.get.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <p className="font-mono">{d.service.price}</p>
          <Link href={`/${lang}/request`} className="btn btn-solid">{d.service.cta}</Link>
        </div>
      </Section>

      <Section id="faq">
        <Label>{d.faq.label}</Label>
        <H2>{d.faq.title}</H2>
        <div className="mt-8 space-y-3">
          {d.faq.items.map((x) => (
            <details key={x.q} className="glass rounded-2xl p-5">
              <summary className="cursor-pointer font-medium">{x.q}</summary>
              <p className="mt-3 text-sm text-muted">{x.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="results">
        <Label>{d.results.label}</Label>
        <H2>{d.results.title}</H2>
        <p className="mt-5 font-mono text-sm text-muted">{d.results.body}</p>
      </Section>
    </>
  );
}
