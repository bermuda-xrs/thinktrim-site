import Link from "next/link";
import { notFound } from "next/navigation";
import RequestForm from "@/components/RequestForm";
import { isLang, t } from "@/lib/content";

export default async function Request({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const f = t(lang).form;
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 md:py-24">
      <h1 className="text-4xl font-semibold tracking-tight">{f.title}</h1>
      <p className="mb-8 mt-4 text-muted">{f.sub}</p>
      <RequestForm lang={lang} />
      <p className="mt-6 text-sm"><Link className="underline underline-offset-4" href={`/${lang}`}>{f.back}</Link></p>
    </div>
  );
}
