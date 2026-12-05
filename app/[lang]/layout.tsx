import type { Metadata } from "next";
import { Instrument_Sans, IBM_Plex_Mono, Noto_Sans_KR } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isLang, langs, t } from "@/lib/content";
import LiquidGlass from "@/components/LiquidGlass";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const sans = Instrument_Sans({ variable: "--font-latin", subsets: ["latin"] });
const mono = IBM_Plex_Mono({ variable: "--font-mono-latin", subsets: ["latin"], weight: ["400", "500"] });
const kr = Noto_Sans_KR({ variable: "--font-kr", subsets: ["latin"], display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: t(lang).meta.title, description: t(lang).meta.description };
}

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} className={`${sans.variable} ${mono.variable} ${kr.variable}`}>
      <body className="min-h-screen flex flex-col">
        <div className="bg-scene" aria-hidden />
        <div className="grain" aria-hidden />
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 glass px-3 py-2">
          {t(lang).skip}
        </a>
        <Nav lang={lang} />
        <main id="main" className="flex-1">{children}</main>
        <Footer lang={lang} />
        <LiquidGlass />
      </body>
    </html>
  );
}
