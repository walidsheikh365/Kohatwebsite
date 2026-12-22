import type { Metadata } from "next";
import Link from "next/link";
import { CorporateInformation } from "@/components/CorporateInformation";
import { EnglishOnly, EnglishOnlyNote } from "@/components/EnglishOnly";
import { HighlightsTable } from "@/components/HighlightsTable";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/content/company";
import { financialCalendar, latestQuarter, shareInfo } from "@/content/investors";
import { financialReports } from "@/content/reports";
import { arrow, localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";
import { latestOf, reportTitle } from "@/lib/reports";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/investors", {
    en: {
      title: "Investor Relations",
      description:
        "Kohat Cement Company Limited (PSX: KOHC) investor relations: financial highlights, EPS, P/E and break-up value, annual and quarterly reports, announcements, shareholder information and governance.",
    },
    ur: {
      title: "سرمایہ کاروں سے تعلقات",
      description:
        "کوہاٹ سیمنٹ کمپنی لمیٹڈ (PSX: KOHC): مالیاتی جھلکیاں، فی حصص آمدنی، سالانہ اور سہ ماہی رپورٹس، اعلانات، حصص یافتگان کی معلومات اور کارپوریٹ گورننس۔",
    },
  });
}

const AR_KEY_DATA = "https://www.kohatcement.com/pdf_files/reports/639264929004034218_Kohat_Cement_AR_2026.pdf#page=55";

const copy: Localized<{
  eyebrow: string;
  title: string;
  intro: [string, string];
  strengthEyebrow: string;
  strengthTitle: string;
  stats: { big: string; text: string }[];
  latestDocs: string;
  annual: string;
  quarterly: string;
  q1Note: string;
  rating: string;
  ratingText: string;
  upcoming: string;
  tentative: string;
  highlights: string;
  highlightsSource: string;
  info: string;
  sections: { href: string; title: string; text: string }[];
}> = {
  en: {
    eyebrow: "Investor relations",
    title: "Investor Relations",
    intro: [`${company.name} is listed on the Pakistan Stock Exchange under the symbol`, "View live share price on PSX"],
    strengthEyebrow: "Strength on the balance sheet",
    strengthTitle: "Built to last, financially too.",
    stats: [
      { big: shareInfo.rating.longTerm, text: `${shareInfo.rating.agency} long-term entity rating, ${shareInfo.rating.outlook.toLowerCase()} outlook` },
      { big: "3×", text: "growth in profit after tax, FY2021 to FY2026" },
      { big: "PKR 58.7bn", text: "shareholders' equity at 30 June 2026" },
    ],
    latestDocs: "Latest documents and results",
    annual: "Latest annual report",
    quarterly: "Latest quarterly report",
    q1Note: `Change versus Q1 FY2026. Source: ${latestQuarter.source}.`,
    rating: "Credit rating",
    ratingText: `${shareInfo.rating.agency}: ${shareInfo.rating.longTerm} / ${shareInfo.rating.shortTerm}, ${shareInfo.rating.outlook.toLowerCase()} outlook`,
    upcoming: "Upcoming",
    tentative: "(tentative)",
    highlights: "Financial highlights",
    highlightsSource: "Source: Annual Report 2026, key financial data (PDF)",
    info: "Investor information",
    sections: [
      { href: "/investors/financial-reports", title: "Financial reports", text: "Annual and quarterly reports from 2008 to today." },
      { href: "/investors/announcements", title: "Announcements & meetings", text: "General meetings, elections, notices, proxy forms and corporate briefings." },
      { href: "/investors/shareholder-information", title: "Shareholder information", text: "Pattern of shareholding, free float, credit rating, share registrar, complaints." },
      { href: "/investors/governance", title: "Governance", text: "Board, committees, policies and the statement of compliance." },
    ],
  },
  ur: {
    eyebrow: "سرمایہ کاروں سے تعلقات",
    title: "سرمایہ کاروں سے تعلقات",
    intro: [`${company.nameUr} پاکستان اسٹاک ایکسچینج پر اس علامت کے تحت درج ہے:`, "پی ایس ایکس پر حصص کی تازہ قیمت دیکھیں"],
    strengthEyebrow: "مالیاتی مضبوطی",
    strengthTitle: "دیرپا مضبوط، مالی لحاظ سے بھی۔",
    stats: [
      { big: shareInfo.rating.longTerm, text: "پاکرا (PACRA) کی طویل مدتی ادارہ جاتی ریٹنگ، مستحکم آؤٹ لک" },
      { big: "3×", text: "بعد از ٹیکس منافع میں اضافہ، مالی سال 2021 سے 2026 تک" },
      { big: "58.7 ارب روپے", text: "حصص یافتگان کی ایکویٹی، 30 جون 2026 تک" },
    ],
    latestDocs: "تازہ ترین دستاویزات اور نتائج",
    annual: "تازہ ترین سالانہ رپورٹ",
    quarterly: "تازہ ترین سہ ماہی رپورٹ",
    q1Note: `مالی سال 2026 کی پہلی سہ ماہی کے مقابلے میں تبدیلی۔ ماخذ: ${latestQuarter.source}۔`,
    rating: "کریڈٹ ریٹنگ",
    ratingText: `\u2066${shareInfo.rating.agency}: ${shareInfo.rating.longTerm} / ${shareInfo.rating.shortTerm}\u2069، مستحکم آؤٹ لک`,
    upcoming: "آئندہ",
    tentative: "(متوقع)",
    highlights: "مالیاتی جھلکیاں",
    highlightsSource: "ماخذ: سالانہ رپورٹ 2026، اہم مالیاتی اعداد و شمار (PDF)",
    info: "سرمایہ کاروں کے لیے معلومات",
    sections: [
      { href: "/investors/financial-reports", title: "مالیاتی رپورٹس", text: "2008 سے آج تک کی سالانہ اور سہ ماہی رپورٹس۔" },
      { href: "/investors/announcements", title: "اعلانات اور اجلاس", text: "عام اجلاس، انتخابات، نوٹسز، پراکسی فارم اور کارپوریٹ بریفنگز۔" },
      { href: "/investors/shareholder-information", title: "حصص یافتگان کی معلومات", text: "حصص داری کا ڈھانچہ، فری فلوٹ، کریڈٹ ریٹنگ، شیئر رجسٹرار اور شکایات۔" },
      { href: "/investors/governance", title: "کارپوریٹ گورننس", text: "بورڈ، کمیٹیاں، پالیسیاں اور تعمیل کا بیان۔" },
    ],
  },
};

export default async function InvestorsPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const annual = latestOf(financialReports, "annual");
  const interim = latestOf(financialReports, "interim");
  const upcoming = financialCalendar.filter((e) => e.status === "upcoming");

  return (
    <>
      <PageHeader
        tone="formal"
        eyebrow={t.eyebrow}
        title={t.title}
        intro={
          <>
            {t.intro[0]} <strong className="font-sans">{company.symbol}</strong>.{" "}
            <a href={company.psxUrl} target="_blank" rel="noopener noreferrer" className="text-kohat underline">
              {t.intro[1]}
            </a>
            {locale === "ur" ? "۔" : "."}
          </>
        }
      />

      <div className="mx-auto max-w-7xl space-y-14 px-5 py-12">
        <section aria-labelledby="strength-heading">
          <p className="eyebrow text-kohat">{t.strengthEyebrow}</p>
          <h2 id="strength-heading" className="display mt-3 text-4xl font-black md:text-5xl">{t.strengthTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {t.stats.map((s) => (
              <div key={s.text} className="rounded-xl border border-black/10 bg-white p-7">
                <p dir="auto" className="display text-5xl font-black rtl:text-right">{s.big}</p>
                <p className="mt-3 text-ash">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="latest-heading" className="grid gap-6 lg:grid-cols-3">
          <h2 id="latest-heading" className="sr-only">{t.latestDocs}</h2>
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <p className="eyebrow text-ash">{t.annual}</p>
            {annual ? (
              <a href={annual.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr" className="mt-2 block font-sans text-lg font-bold hover:text-kohat hover:underline rtl:text-right">
                {reportTitle(annual)} (PDF)
              </a>
            ) : null}
            <p className="eyebrow mt-6 text-ash">{t.quarterly}</p>
            {interim ? (
              <a href={interim.url} target="_blank" rel="noopener noreferrer" lang="en" dir="ltr" className="mt-2 block font-sans text-lg font-bold hover:text-kohat hover:underline rtl:text-right">
                {reportTitle(interim)} (PDF)
              </a>
            ) : null}
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <EnglishOnly locale={locale}>
              <p className="eyebrow text-ash">{latestQuarter.title}</p>
              <dl className="mt-3 space-y-3">
                {latestQuarter.items.map((i) => (
                  <div key={i.label} className="flex items-baseline justify-between gap-4 border-b border-black/5 pb-2">
                    <dt className="text-sm">{i.label}</dt>
                    <dd className="text-right">
                      <span className="font-bold tabular-nums">{i.value}</span>{" "}
                      <span className="text-sm text-green-700">{i.change}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </EnglishOnly>
            <p className="mt-3 text-xs text-ash">{t.q1Note}</p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <p className="eyebrow text-ash">{t.rating}</p>
            <p className="mt-2 text-lg font-bold">{t.ratingText}</p>
            <p className="eyebrow mt-6 text-ash">{t.upcoming}</p>
            <EnglishOnly locale={locale}>
              <ul className="mt-2 space-y-2 text-sm">
                {upcoming.slice(0, 2).map((e) => (
                  <li key={e.event}>
                    <span className="font-semibold">{e.event}</span>
                    <br />
                    <span className="text-ash">{e.date} (tentative)</span>
                  </li>
                ))}
              </ul>
            </EnglishOnly>
          </div>
        </section>

        <section aria-labelledby="highlights-heading" id="financial-highlights" className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="highlights-heading" className="text-2xl font-bold">{t.highlights}</h2>
            <a href={AR_KEY_DATA} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-kohat hover:underline">
              {t.highlightsSource}
            </a>
          </div>
          <div className="mt-5 space-y-3">
            <EnglishOnlyNote locale={locale} text="مالیاتی جدول انگریزی میں ہے؛ اعداد ملین روپے میں ہیں جب تک کہ کچھ اور نہ لکھا ہو۔" />
            <EnglishOnly locale={locale}>
              <HighlightsTable />
            </EnglishOnly>
          </div>
        </section>

        <section aria-labelledby="sections-heading" className="pb-6">
          <h2 id="sections-heading" className="text-2xl font-bold">{t.info}</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.sections.map((s) => (
              <li key={s.href}>
                <Link href={localePath(locale, s.href)} className="block h-full rounded-xl border border-black/10 bg-white p-5 hover:border-ink">
                  <span className="block font-bold">
                    {s.title} {arrow(locale)}
                  </span>
                  <span className="mt-2 block text-sm text-ash">{s.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <CorporateInformation locale={locale} />
      </div>
    </>
  );
}
