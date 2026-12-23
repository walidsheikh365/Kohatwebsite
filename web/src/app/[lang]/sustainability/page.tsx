import type { Metadata } from "next";
import Image from "next/image";
import { CsrHistory } from "@/components/CsrHistory";
import { PageHeader } from "@/components/PageHeader";
import { PowerDonut } from "@/components/PowerDonut";
import { Reveal } from "@/components/Reveal";
import { communityHighlights, communityStories, csrBreakdown, energyFacts, peopleFacts } from "@/content/sustainability";
import type { Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/sustainability", {
    en: {
      title: "Sustainability – Energy, Community & People",
      description:
        "43.6% of Kohat Cement's power came from renewable sources in FY2026. PKR 104 million invested in education, health and community programmes around Kohat.",
    },
    ur: {
      title: "پائیداری – توانائی، کمیونٹی اور افراد",
      description:
        "مالی سال 2026 میں کوہاٹ سیمنٹ کی 43.6% بجلی قابلِ تجدید ذرائع سے آئی۔ کوہاٹ کے اطراف تعلیم، صحت اور کمیونٹی پروگراموں میں 10 کروڑ 40 لاکھ روپے کی سرمایہ کاری۔",
    },
  });
}

const AR_ESG = "https://www.kohatcement.com/pdf_files/reports/639264929004034218_Kohat_Cement_AR_2026.pdf#page=38";

const copy: Localized<{
  eyebrow: string;
  title: [string, string];
  intro: string;
  energyEyebrow: string;
  energyTitle: string;
  energyText: [string, string];
  communityEyebrow: string;
  communityTitle: string;
  communityLead: string;
  award: string;
  awardText: string;
  peopleEyebrow: string;
  peopleTitle: string;
  peopleText: string;
  reports: string;
  reportsText: [string, string, string];
}> = {
  en: {
    eyebrow: "Sustainability",
    title: ["Strong for", "the long haul."],
    intro:
      "A cement plant is part of its landscape for generations. We work to use less, waste less, and leave Kohat stronger than we found it.",
    energyEyebrow: "Energy & environment",
    energyTitle: "Making more of our own power.",
    energyText: [
      "An independent, EPA-certified laboratory monitors our plant emissions and wastewater, and bag-filter dust collectors run at the main dust-producing points of the plant. We are also evaluating battery storage to get more from our solar plant.",
      "We are open about the rest of our energy mix: coal remains our main kiln fuel, and a 28.5 MW coal-fired captive power plant is under construction to make supply more reliable. Our goal is to keep raising the share of power we generate from solar and waste heat.",
    ],
    communityEyebrow: "Community",
    communityTitle: "PKR 410 million since 2020.",
    communityLead: "PKR 104.42 million of it in FY2026, up 8.8% on the year before. Where it went from FY2020 to FY2026 (PKR million):",
    award: "AWARD",
    awardText:
      "Recognised with the National Forum for Environment & Health 18th Annual CSR Award 2026 in the category “CSR Round ’O Clock”.",
    peopleEyebrow: "People & safety",
    peopleTitle: "Strength is people.",
    peopleText:
      "We offer provident fund, health and life insurance, and a free 24/7 dispensary and ambulance for employees and their families. Our Gender Diversity Policy commits us to equal opportunity, and we report our gender pay gap each year in the annual report.",
    reports: "Reports",
    reportsText: [
      "Our full Environment, Social and Governance report, prepared in line with SECP's ESG guidelines, is part of the",
      "Annual Report 2026 (PDF)",
      ".",
    ],
  },
  ur: {
    eyebrow: "پائیداری",
    title: ["طویل سفر کے لیے", "مضبوط۔"],
    intro:
      "سیمنٹ پلانٹ نسلوں تک اپنے علاقے کا حصہ رہتا ہے۔ ہماری کوشش ہے کہ کم وسائل استعمال کریں، کم ضائع کریں، اور کوہاٹ کو پہلے سے زیادہ مضبوط چھوڑیں۔",
    energyEyebrow: "توانائی اور ماحولیات",
    energyTitle: "اپنی بجلی خود بنانے کی طرف۔",
    energyText: [
      "ایک آزاد، ای پی اے سے تصدیق شدہ لیبارٹری ہمارے پلانٹ کے اخراج اور استعمال شدہ پانی کی نگرانی کرتی ہے، اور پلانٹ میں گرد پیدا کرنے والے اہم مقامات پر بیگ فلٹر ڈسٹ کلیکٹر نصب ہیں۔ ہم اپنے سولر پلانٹ سے زیادہ فائدہ اٹھانے کے لیے بیٹری اسٹوریج پر بھی غور کر رہے ہیں۔",
      "ہم اپنے باقی توانائی کے ذرائع کے بارے میں بھی واضح ہیں: کوئلہ اب بھی بھٹی کا بنیادی ایندھن ہے، اور سپلائی کو زیادہ قابلِ اعتماد بنانے کے لیے 28.5 میگاواٹ کا کوئلے سے چلنے والا کیپٹو پاور پلانٹ زیرِ تعمیر ہے۔ ہمارا ہدف شمسی اور ویسٹ ہیٹ سے بننے والی بجلی کا حصہ مسلسل بڑھانا ہے۔",
    ],
    communityEyebrow: "کمیونٹی",
    communityTitle: "2020 سے اب تک 41 کروڑ روپے۔",
    communityLead: "اس میں سے مالی سال 2026 میں 10 کروڑ 44 لاکھ روپے، جو پچھلے سال سے 8.8% زیادہ ہے۔ مالی سال 2020 سے 2026 تک رقم کہاں خرچ ہوئی (ملین روپے):",
    award: "ایوارڈ",
    awardText: "نیشنل فورم فار انوائرنمنٹ اینڈ ہیلتھ کے 18ویں سالانہ سی ایس آر ایوارڈ 2026 سے نوازا گیا، زمرہ “CSR Round ’O Clock”۔",
    peopleEyebrow: "افراد اور حفاظت",
    peopleTitle: "طاقت لوگوں سے ہے۔",
    peopleText:
      "ہم ملازمین اور ان کے اہلِ خانہ کو پراویڈنٹ فنڈ، صحت اور زندگی کا بیمہ، اور مفت چوبیس گھنٹے ڈسپنسری اور ایمبولینس فراہم کرتے ہیں۔ ہماری صنفی تنوع کی پالیسی مساوی مواقع کی ضمانت دیتی ہے، اور ہم ہر سال اپنی سالانہ رپورٹ میں مردوں اور خواتین کی تنخواہوں کا فرق شائع کرتے ہیں۔",
    reports: "رپورٹس",
    reportsText: [
      "ایس ای سی پی کی ای ایس جی ہدایات کے مطابق تیار کردہ ہماری مکمل ماحولیاتی، سماجی اور گورننس رپورٹ",
      "سالانہ رپورٹ 2026 (PDF، انگریزی)",
      " کا حصہ ہے۔",
    ],
  },
};

export default async function SustainabilityPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const ur = locale === "ur";
  const max = Math.max(...csrBreakdown.map((c) => c.value));
  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={<>{t.title[0]}<br />{t.title[1]}</>} intro={t.intro} />

      <section id="energy" className="relative isolate scroll-mt-24 overflow-hidden bg-ink text-white">
        <Image src="/images/plant-night.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
        <div className="mx-auto max-w-7xl px-5 py-20">
          <p className="eyebrow text-sun">{t.energyEyebrow}</p>
          <h2 className="display mt-3 max-w-3xl text-4xl font-black md:text-6xl">{t.energyTitle}</h2>
          <div className="mt-12 grid items-center gap-12 lg:grid-cols-2">
            <PowerDonut locale={locale} />
            <ul className="grid gap-4 sm:grid-cols-2">
              {energyFacts.map((fact) => {
                const f = ur ? fact.ur : fact;
                return (
                  <li key={fact.label} className="rounded-2xl bg-white/5 p-5 backdrop-blur">
                    <p dir="auto" className="display text-3xl font-black text-sun rtl:text-right">{f.stat}</p>
                    <p className="mt-2 text-sm text-white/80">{f.label}</p>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="mt-12 grid gap-6 text-white/80 md:grid-cols-2">
            <p>{t.energyText[0]}</p>
            <p>{t.energyText[1]}</p>
          </div>
        </div>
      </section>

      <section id="community" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20" aria-labelledby="community-heading">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow text-kohat">{t.communityEyebrow}</p>
            <h2 id="community-heading" className="display mt-3 text-4xl font-black md:text-6xl">{t.communityTitle}</h2>
            <p className="mt-4 text-lg text-ash">{t.communityLead}</p>
            <ul className="mt-8 space-y-4">
              {csrBreakdown.map((c) => (
                <li key={c.label}>
                  <div className="flex justify-between text-sm font-semibold">
                    <span>{ur ? c.ur : c.label}</span>
                    <span className="font-sans tabular-nums">{c.value.toFixed(2)}</span>
                  </div>
                  <div className="mt-1.5 h-3 rounded-full bg-concrete">
                    <div className="h-3 rounded-full bg-kohat" style={{ width: `${(c.value / max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            {(() => {
              const trees = communityHighlights.find((h) => h.title === "Trees planted")!;
              const tr = ur ? trees.ur : trees;
              return (
                <div className="mt-8 flex items-center gap-5 rounded-2xl bg-leaf/15 p-5">
                  <p dir="auto" className="display shrink-0 text-4xl font-black text-green-800">{tr.stat}</p>
                  <div>
                    <p className="font-bold">{tr.title}</p>
                    <p className="text-sm text-ash">{tr.text}</p>
                  </div>
                </div>
              );
            })()}
            <p className="mt-4 rounded-2xl bg-ink p-5 text-white">
              <span className="me-2 rounded-full bg-sun px-3 py-1 text-xs font-black text-ink">{t.award}</span>
              {t.awardText}
            </p>
          </div>
          <div className="grid gap-4">
            {communityStories.map((story, i) => {
              const s = ur ? story.ur : story;
              return (
                <Reveal key={story.title} delayMs={i * 80} className="rounded-3xl bg-white p-6">
                  <h3 className="text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-ash">{s.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
        <div className="mt-12">
          <CsrHistory locale={locale} />
        </div>
      </section>

      <section id="people" className="concrete scroll-mt-24" aria-labelledby="people-heading">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <p className="eyebrow text-kohat">{t.peopleEyebrow}</p>
          <h2 id="people-heading" className="display mt-3 text-4xl font-black md:text-5xl">{t.peopleTitle}</h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {peopleFacts.map((fact) => {
              const p = ur ? fact.ur : fact;
              return (
                <li key={fact.label} className="rounded-3xl bg-white p-6">
                  <p dir="auto" className="display text-4xl font-black text-kohat rtl:text-right">{p.stat}</p>
                  <p className="mt-2 text-ash">{p.label}</p>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 max-w-3xl text-ash">{t.peopleText}</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16">
        <h2 className="text-2xl font-bold">{t.reports}</h2>
        <p className="mt-2 text-ash">
          {t.reportsText[0]}{" "}
          <a className="font-semibold text-kohat hover:underline" href={AR_ESG} target="_blank" rel="noopener noreferrer">
            {t.reportsText[1]}
          </a>
          {t.reportsText[2]}
        </p>
      </section>
    </>
  );
}
