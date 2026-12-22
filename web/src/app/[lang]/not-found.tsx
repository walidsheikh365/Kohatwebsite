import Link from "next/link";
import { Elephant } from "@/components/Elephant";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

const copy: Localized<{ eyebrow: string; title: string; text: string; home: string; reports: string; contact: string }> = {
  en: {
    eyebrow: "Error 404",
    title: "This page didn't set.",
    text: "Our elephant never forgets, but even it can't find this page. It may have moved when we rebuilt the website.",
    home: "Go home",
    reports: "Financial reports",
    contact: "Contact us",
  },
  ur: {
    eyebrow: "خرابی 404",
    title: "یہ صفحہ نہیں ملا۔",
    text: "ہمارا ہاتھی کبھی نہیں بھولتا، مگر یہ صفحہ اسے بھی نہیں مل رہا۔ ہو سکتا ہے ویب سائٹ کی نئی تعمیر کے دوران یہ کہیں اور منتقل ہو گیا ہو۔",
    home: "ہوم پیج",
    reports: "مالیاتی رپورٹس",
    contact: "ہم سے رابطہ کریں",
  },
};

export default async function NotFound() {
  const locale = await getLocale();
  const t = copy[locale];
  const href = (path: string) => localePath(locale, path);
  return (
    <section className="concrete">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
        <Elephant tagline className="h-48 w-auto text-kohat" title="Kohat Cement" />
        <p className="eyebrow mt-6 text-kohat">{t.eyebrow}</p>
        <h1 className="display mt-3 text-5xl font-black md:text-7xl">{t.title}</h1>
        <p className="mt-5 max-w-xl text-lg text-ash">{t.text}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={href("/")} className="rounded-full bg-kohat px-6 py-3 font-bold text-white hover:bg-ink">{t.home}</Link>
          <Link href={href("/investors/financial-reports")} className="rounded-full border-2 border-ink px-6 py-3 font-bold hover:bg-ink hover:text-white">
            {t.reports}
          </Link>
          <Link href={href("/contact")} className="rounded-full border-2 border-ink px-6 py-3 font-bold hover:bg-ink hover:text-white">{t.contact}</Link>
        </div>
      </div>
    </section>
  );
}
