import { notFound } from "next/navigation";
import { GROBLE_APP, isLang, t } from "@/lib/content";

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
            <a href="#get" className="btn btn-solid">{d.hero.cta}</a>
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

      <Section id="editions" label={d.editions.label} title={d.editions.title}>
        <div className="mt-10">
          {d.editions.items.map((x) => (
            <div key={x.name} className="rule grid gap-2 py-6 md:grid-cols-[14rem_1fr_12rem] md:gap-6">
              <h3 className="text-2xl font-medium">{x.name}</h3>
              <p className="max-w-xl text-muted">{x.d}</p>
              <p className="mono text-sm text-muted md:text-right">{x.tag}</p>
            </div>
          ))}
        </div>
        <p className="rule pt-6 text-fg md:max-w-2xl">{d.editions.note}</p>
      </Section>

      <Section id="app" label={d.app.label} title={d.app.title}>
        <p className="mt-6 max-w-2xl text-lg text-muted">{d.app.body}</p>
        <div className="glass mt-10">
          <div className="titlebar mono" aria-hidden>
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="ml-3">thinktrim — app</span>
          </div>
          <dl className="px-6 md:px-10">
            {d.app.tabs.map((x, i) => (
              <div key={x.t} className={`grid gap-2 py-5 md:grid-cols-[10rem_1fr] md:gap-6 ${i ? "rule" : ""}`}>
                <dt className="mono">{x.t}</dt>
                <dd className="max-w-2xl text-muted">{x.d}</dd>
              </div>
            ))}
          </dl>
        </div>
        <h3 className="mt-12 font-medium">{d.app.needsTitle}</h3>
        <ul className="mt-4 max-w-2xl space-y-3 text-muted">{d.app.needs.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="rule mt-8 max-w-2xl pt-6">{d.app.privacy}</p>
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

      <Section id="get" label={d.get.label} title={d.get.title}>
        <div className="glass mt-10 max-w-2xl">
          <div className="titlebar mono" aria-hidden>
            <span className="dot" /><span className="dot" /><span className="dot" />
            <span className="ml-3">ThinkTrim-Setup.exe</span>
          </div>
          <div className="p-6 md:p-8">
            <p className="text-muted">{d.get.body}</p>
            <p className="mono mt-6 text-2xl">{d.get.price}</p>
            <div className="mt-4">
              {GROBLE_APP ? (
                <a href={GROBLE_APP} target="_blank" rel="noopener noreferrer" className="btn btn-solid">{d.get.buy}</a>
              ) : (
                <span className="mono inline-block border border-white/30 px-3 py-2 text-sm">{d.get.soon}</span>
              )}
            </div>
          </div>
        </div>
      </Section>

      <Section id="faq" label={d.faq.label} title={d.faq.title}>
        <div className="mt-10">
          {d.faq.items.map((x, i) => (
            <details key={x.q} className="rule group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                <span>
                  {x.q}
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
