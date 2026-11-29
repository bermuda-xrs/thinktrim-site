import Link from "next/link";
import { notFound } from "next/navigation";
import Countdown from "@/components/Countdown";
import { GITHUB, GROBLE_27B, RESULTS_DEADLINE, isLang, t } from "@/lib/content";

// Editorial section: narrow label rail on the left, content on the right, hairline above.
const Section = ({ id, label, title, children }: { id?: string; label: string; title: string; children?: React.ReactNode }) => (
  <section id={id} className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-20 md:py-28">
    <div className="rule grid gap-6 pt-6 md:grid-cols-[11rem_1fr] md:gap-10">
      <p className="mono text-sm text-muted">~/{label.toLowerCase().replace(/[\s()]+/g, "-").replace(/-$/, "")}</p>
      <div>
        <h2 className="max-w-3xl text-2xl font-medium leading-[1.15] tracking-[-0.03em] md:text-4xl">{title}</h2>
        {children}
      </div>
    </div>
  </section>
);

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const d = t(lang);
  const tr = d.trace;
  const tagOf = (k: "a" | "r" | "s") => tr.tags[k];
  const Lines = ({ rows, offset }: { rows: { k: "a" | "r" | "s"; t: string }[]; offset: number }) => (
    <ol className="mono mt-3 space-y-2 text-[0.8125rem] leading-snug">
      {rows.map((r, i) => (
        <li key={i} className="trace-line grid grid-cols-[4.5rem_1fr] gap-3" style={{ ["--i" as string]: offset + i }}>
          <span className={r.k === "r" ? "text-muted" : r.k === "s" ? "text-bg bg-fg self-start px-1.5 py-0.5 text-center" : "text-fg"}>
            {tagOf(r.k)}
          </span>
          <span className={r.k === "r" ? "text-muted" : "text-fg"}>{r.t}</span>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-16 md:min-h-[calc(100vh-5rem)] md:grid-cols-[1.15fr_1fr] md:pt-10">
        <div>
          <span className="glass mono inline-block px-3 py-1 text-xs">{d.badge}</span>
          <h1 className="mt-7 text-[2rem] font-medium leading-[1.1] tracking-[-0.04em] md:text-[3.25rem]">{d.hero.title}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted">{d.hero.sub}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href={`/${lang}/request`} className="btn btn-solid">{d.hero.cta}</Link>
            <a href={GITHUB} className="btn glass">{d.hero.gh}</a>
          </div>
        </div>

        <figure className="glass" aria-label={d.trace.note}>
          <div className="titlebar mono" aria-hidden>
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="ml-3">thinktrim — zsh</span>
          </div>
          <div className="p-5 md:p-6">
            <p className="mono text-sm"><span className="text-muted">$</span> ask &quot;{tr.q}&quot;</p>
            <div className="mt-5">
              <p className="mono text-xs text-muted"># {tr.without}</p>
              <Lines rows={tr.before} offset={0} />
            </div>
            <div className="rule mt-6 pt-5">
              <p className="mono text-xs text-muted"># {tr.with}</p>
              <Lines rows={tr.after} offset={tr.before.length} />
            </div>
            <figcaption className="mono mt-5 text-xs text-muted">
              # {tr.note}<span className="cursor" aria-hidden />
            </figcaption>
          </div>
        </figure>
      </section>

      <Section label={d.problem.label} title={d.problem.title}>
        <p className="mt-6 max-w-2xl text-lg text-muted">{d.problem.body}</p>
      </Section>

      <Section id="how" label={d.how.label} title={d.how.title}>
        <ol className="mt-10">
          {d.how.steps.map((s, i) => (
            <li key={s.t} className="rule grid gap-2 py-6 md:grid-cols-[3rem_14rem_1fr] md:gap-6">
              <span className="mono text-sm text-muted">{i + 1}</span>
              <h3 className="text-xl font-medium">{s.t}</h3>
              <p className="max-w-xl text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="rule pt-6 text-fg md:max-w-2xl">{d.how.note}</p>
      </Section>

      <Section id="tiers" label={d.tiers.label} title={d.tiers.title}>
        <div className="mt-10">
          {d.tiers.items.map((x) => (
            <div key={x.name} className="rule grid gap-2 py-6 md:grid-cols-[14rem_1fr_12rem] md:gap-6">
              <h3 className="text-2xl font-medium">{x.name}</h3>
              <p className="max-w-xl text-muted">{x.d}</p>
              <p className="mono text-sm text-muted md:text-right">{x.tag}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section label={d.endless.label} title={d.endless.title}>
        <div className="glass mt-8 max-w-2xl">
          <div className="titlebar mono" aria-hidden>
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="ml-3">thinktrim endless</span>
          </div>
          <p className="p-6 text-muted md:p-8">{d.endless.body}</p>
        </div>
      </Section>

      <Section id="service" label={d.service.label} title={d.service.title}>
        <div className="glass mt-10">
          <div className="titlebar mono" aria-hidden>
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="ml-3">thinktrim tune</span>
          </div>
          <div className="grid gap-8 p-6 md:grid-cols-2 md:p-10">
          <div>
            <h3 className="font-medium">{d.service.sendTitle}</h3>
            <ul className="mt-4 space-y-3 text-muted">{d.service.send.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div>
            <h3 className="font-medium">{d.service.getTitle}</h3>
            <ul className="mt-4 space-y-3 text-muted">{d.service.get.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="rule pt-6 md:col-span-2">
            <div className="mono flex flex-wrap items-center justify-between gap-4 py-3">
              <span>{d.service.price.m27}</span>
              <span className="flex flex-wrap items-center gap-4">
                <span>{d.service.price.a27}</span>
                <a href={GROBLE_27B} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{d.service.price.pay}</a>
              </span>
            </div>
            <div className="rule mono flex flex-wrap items-center justify-between gap-4 py-3 text-muted">
              <span>{d.service.price.m128}</span>
              <span className="text-right">
                {d.service.price.soon}
                <Countdown deadline={RESULTS_DEADLINE} />
              </span>
            </div>
            <p className="rule pt-4 text-sm text-muted">{d.service.price.note}</p>
            <div className="mt-4">
              <Link href={`/${lang}/request`} className="btn glass">{d.service.cta}</Link>
            </div>
          </div>
          </div>
        </div>
      </Section>

      <Section id="faq" label={d.faq.label} title={d.faq.title}>
        <div className="mt-10">
          {d.faq.items.map((x, i) => (
            <details key={x.q} className="rule group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                <span>
                  {x.q}
                  {i === d.faq.items.length - 1 && <Countdown deadline={RESULTS_DEADLINE} />}
                </span>
                <span aria-hidden className="mono text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-2xl text-muted">{x.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <Section id="results" label={d.results.label} title={d.results.title}>
        <p className="mono mt-6 text-sm text-muted">{d.results.body}</p>
      </Section>
    </>
  );
}
