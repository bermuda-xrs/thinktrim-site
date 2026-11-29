import { notFound } from "next/navigation";
import { isLang, langs, t } from "@/lib/content";

const pages = ["privacy", "terms", "refund"] as const;
export const generateStaticParams = () => langs.flatMap((lang) => pages.map((legal) => ({ lang, legal })));

export default async function Legal({ params }: { params: Promise<{ lang: string; legal: string }> }) {
  const { lang, legal } = await params;
  if (!isLang(lang) || !(pages as readonly string[]).includes(legal)) notFound();
  const d = t(lang);
  const p = d.legal[legal as (typeof pages)[number]];
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-20">
      <div className="glass rounded-3xl p-8">
        <h1 className="text-3xl font-semibold tracking-tight">{p.title}</h1>
        <p className="mt-6 border border-dashed border-white/50 p-3 font-mono text-sm">{d.legalTodo}</p>
        <p className="mt-6 text-muted">{p.body}</p>
      </div>
    </article>
  );
}
