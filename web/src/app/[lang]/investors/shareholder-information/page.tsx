import type { Metadata } from "next";
import Link from "next/link";
import { EnglishOnly } from "@/components/EnglishOnly";
import { PageHeader } from "@/components/PageHeader";
import { company, corporateInfo } from "@/content/company";
import { shareholdingCategories, shareInfo } from "@/content/investors";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/investors/shareholder-information", {
    en: {
      title: "Shareholder Information",
      description:
        "Kohat Cement pattern of shareholding, free float, PSX listing, PACRA credit rating, share registrar, investor complaints and unclaimed dividends.",
    },
    ur: {
      title: "حصص یافتگان کی معلومات",
      description:
        "کوہاٹ سیمنٹ کے حصص داری کا ڈھانچہ، فری فلوٹ، پی ایس ایکس پر اندراج، پاکرا کریڈٹ ریٹنگ، شیئر رجسٹرار، سرمایہ کاروں کی شکایات اور غیر وصول شدہ منافع۔",
    },
  });
}

const AR = "https://www.kohatcement.com/pdf_files/reports/639264929004034218_Kohat_Cement_AR_2026.pdf";
const n = (v: number) => v.toLocaleString("en-US");

const copy: Localized<{
  eyebrow: string;
  title: string;
  keyInfo: string;
  listing: string;
  psx: string;
  symbol: string;
  companyPage: string;
  sharesInIssue: string;
  sharesNote: string;
  freeFloat: string;
  floatNote: (pct: string) => string;
  rating: string;
  ratingLine: string;
  ratingNote: string;
  pattern: string;
  patternPdf: string;
  patternNote: string;
  registrar: string;
  registrarNote: string;
  tel: string;
  email: string;
  complaints: string;
  secretary: string;
  sdms: [string, string, string];
  dividends: string;
  dividendsText: [string, string, string];
}> = {
  en: {
    eyebrow: "Investor relations",
    title: "Shareholder information",
    keyInfo: "Key share information",
    listing: "Listing",
    psx: "Pakistan Stock Exchange",
    symbol: "Symbol",
    companyPage: "company page ↗",
    sharesInIssue: "Shares in issue",
    sharesNote: `Ordinary shares of ${shareInfo.faceValue} each, at ${shareInfo.freeFloatDate}`,
    freeFloat: "Free float",
    floatNote: (pct) => `Ordinary shares (${pct}%), at ${shareInfo.freeFloatDate}`,
    rating: "Credit rating",
    ratingLine: `${shareInfo.rating.agency}: ${shareInfo.rating.longTerm} (long term) / ${shareInfo.rating.shortTerm} (short term)`,
    ratingNote: `Outlook ${shareInfo.rating.outlook.toLowerCase()}. ${shareInfo.rating.note}.`,
    pattern: "Pattern of shareholding",
    patternPdf: "Full pattern of shareholding at 30 June 2026 (PDF)",
    patternNote: "ANS Capital (Pvt.) Limited, the holding company, owns 552,411,600 shares (60.09%). Source: Annual Report 2026.",
    registrar: "Share registrar",
    registrarNote:
      "Contact the share registrar for share transfers, changes of address, CNIC and bank details for dividends, and lost certificates.",
    tel: "Tel",
    email: "Email",
    complaints: "Investor complaints",
    secretary: "Company Secretary",
    sdms: ["If your complaint is not resolved, you may lodge it with the SECP through the", "Service Desk Management System", "."],
    dividends: "Dividends and unclaimed shares",
    dividendsText: [
      "No cash or stock dividend was declared for FY2021 to FY2026; the Board has retained earnings to fund the company's projects. Shareholders with unclaimed dividends or shares from earlier years should contact the share registrar. Historical notices are listed under",
      "announcements",
      ".",
    ],
  },
  ur: {
    eyebrow: "سرمایہ کاروں سے تعلقات",
    title: "حصص یافتگان کی معلومات",
    keyInfo: "حصص کی اہم معلومات",
    listing: "اندراج",
    psx: "پاکستان اسٹاک ایکسچینج",
    symbol: "علامت",
    companyPage: "کمپنی کا صفحہ ↗",
    sharesInIssue: "جاری شدہ حصص",
    sharesNote: "2 روپے فی حصص کے عام حصص، 30 جون 2026 تک",
    freeFloat: "فری فلوٹ",
    floatNote: (pct) => `عام حصص (${pct}%)، 30 جون 2026 تک`,
    rating: "کریڈٹ ریٹنگ",
    ratingLine: `${shareInfo.rating.agency}: \u2066${shareInfo.rating.longTerm}\u2069 (طویل مدتی) / \u2066${shareInfo.rating.shortTerm}\u2069 (قلیل مدتی)`,
    ratingNote: "آؤٹ لک مستحکم۔ سالانہ رپورٹ 2026 کے مطابق برقرار۔",
    pattern: "حصص داری کا ڈھانچہ",
    patternPdf: "30 جون 2026 تک حصص داری کا مکمل ڈھانچہ (PDF، انگریزی)",
    patternNote: "ہولڈنگ کمپنی اے این ایس کیپیٹل (پرائیویٹ) لمیٹڈ کے پاس 552,411,600 حصص (60.09%) ہیں۔ ماخذ: سالانہ رپورٹ 2026۔",
    registrar: "شیئر رجسٹرار",
    registrarNote:
      "حصص کی منتقلی، پتے کی تبدیلی، منافع کے لیے شناختی کارڈ اور بینک کی تفصیلات، اور گم شدہ سرٹیفکیٹس کے لیے شیئر رجسٹرار سے رابطہ کریں۔",
    tel: "فون",
    email: "ای میل",
    complaints: "سرمایہ کاروں کی شکایات",
    secretary: "کمپنی سیکرٹری",
    sdms: ["اگر آپ کی شکایت حل نہ ہو تو آپ ایس ای سی پی کے", "سروس ڈیسک مینجمنٹ سسٹم", " کے ذریعے شکایت درج کرا سکتے ہیں۔"],
    dividends: "منافع اور غیر وصول شدہ حصص",
    dividendsText: [
      "مالی سال 2021 سے 2026 تک کوئی نقد یا بونس منافع کا اعلان نہیں کیا گیا؛ بورڈ نے کمپنی کے منصوبوں کے لیے آمدنی محفوظ رکھی ہے۔ گزشتہ برسوں کے غیر وصول شدہ منافع یا حصص رکھنے والے حصص یافتگان شیئر رجسٹرار سے رابطہ کریں۔ پرانے نوٹسز",
      "اعلانات",
      " میں دیکھے جا سکتے ہیں۔",
    ],
  },
};

export default async function ShareholderInformationPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const floatPct = ((shareInfo.freeFloat / shareInfo.totalShares) * 100).toFixed(1);
  return (
    <>
      <PageHeader tone="formal" eyebrow={t.eyebrow} title={t.title} />
      <div className="mx-auto max-w-7xl space-y-12 px-5 py-10">
        <section aria-label={t.keyInfo} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="eyebrow text-ash">{t.listing}</p>
            <p className="mt-2 font-bold">{t.psx}</p>
            <p className="text-sm">
              {t.symbol} <strong className="font-sans">{company.symbol}</strong> ·{" "}
              <a className="text-kohat underline" href={company.psxUrl} target="_blank" rel="noopener noreferrer">
                {t.companyPage}
              </a>
            </p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="eyebrow text-ash">{t.sharesInIssue}</p>
            <p className="mt-2 font-sans font-bold tabular-nums">{n(shareInfo.totalShares)}</p>
            <p className="text-sm text-ash">{t.sharesNote}</p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="eyebrow text-ash">{t.freeFloat}</p>
            <p className="mt-2 font-sans font-bold tabular-nums">{n(shareInfo.freeFloat)}</p>
            <p className="text-sm text-ash">{t.floatNote(floatPct)}</p>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <p className="eyebrow text-ash">{t.rating}</p>
            <p className="mt-2 font-bold">{t.ratingLine}</p>
            <p className="text-sm text-ash">{t.ratingNote}</p>
          </div>
        </section>

        <section aria-labelledby="pattern-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="pattern-heading" className="text-2xl font-bold">{t.pattern}</h2>
            <a className="text-sm font-semibold text-kohat hover:underline" href={`${AR}#page=216`} target="_blank" rel="noopener noreferrer">
              {t.patternPdf}
            </a>
          </div>
          <EnglishOnly locale={locale} className="mt-5 overflow-x-auto rounded-xl border border-black/10">
            <table className="data-table">
              <caption className="sr-only">Categories of shareholders at 30 June 2026</caption>
              <thead>
                <tr>
                  <th scope="col">Category of shareholder</th>
                  <th scope="col" className="num">Shares held</th>
                  <th scope="col" className="num">Percentage</th>
                </tr>
              </thead>
              <tbody>
                {shareholdingCategories.map((c) => (
                  <tr key={c.label}>
                    <th scope="row" className="font-normal">{c.label}</th>
                    <td className="num">{n(c.shares)}</td>
                    <td className="num">{c.pct.toFixed(2)}%</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Total</th>
                  <td className="num font-bold">{n(shareInfo.totalShares)}</td>
                  <td className="num font-bold">100.00%</td>
                </tr>
              </tbody>
            </table>
          </EnglishOnly>
          <p className="mt-3 text-xs text-ash">{t.patternNote}</p>
        </section>

        <section aria-labelledby="registrar-heading" className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-black/10 bg-white p-6">
            <h2 id="registrar-heading" className="text-xl font-bold">{t.registrar}</h2>
            <div lang="en" dir="ltr" className="font-sans rtl:text-right">
              <p className="mt-3 font-semibold">{corporateInfo.registrar.name}</p>
              <p className="text-ash">{corporateInfo.registrar.address}</p>
            </div>
            <p className="mt-2 text-sm">
              {t.tel}: <span dir="ltr" className="font-sans">{corporateInfo.registrar.phone}</span>
              <br />
              {t.email}:{" "}
              <a className="font-sans text-kohat underline" href={`mailto:${corporateInfo.registrar.email}`}>
                {corporateInfo.registrar.email}
              </a>
              <br />
              <a className="font-sans text-kohat underline" href={corporateInfo.registrar.website} target="_blank" rel="noopener noreferrer">
                hmaconsultants.com ↗
              </a>
            </p>
            <p className="mt-4 text-sm text-ash">{t.registrarNote}</p>
          </div>

          <div id="complaints" className="scroll-mt-28 rounded-xl border border-black/10 bg-white p-6">
            <h2 className="text-xl font-bold">{t.complaints}</h2>
            <p className="mt-3 font-semibold">
              <span lang="en" dir="ltr" className="font-sans">{corporateInfo.companySecretary}</span>{locale === "ur" ? "، " : ", "}{t.secretary}
            </p>
            <p className="text-ash">{locale === "ur" ? "36-37 پی، گلبرگ II، لاہور" : "36-37 P, Gulberg II, Lahore"}</p>
            <p className="mt-2 text-sm">
              {t.tel}: <span dir="ltr" className="font-sans">+92 42 111 115 225 (111-KCCL)</span>
              <br />
              {t.email}:{" "}
              <a className="font-sans text-kohat underline" href={`mailto:${company.email}`}>
                {company.email}
              </a>
            </p>
            <p className="mt-4 text-sm text-ash">
              {t.sdms[0]}{" "}
              <a className="text-kohat underline" href="https://sdms.secp.gov.pk" target="_blank" rel="noopener noreferrer">
                {t.sdms[1]}
              </a>
              {t.sdms[2]}
            </p>
          </div>
        </section>

        <section aria-labelledby="dividends-heading" className="rounded-xl border border-black/10 bg-white p-6">
          <h2 id="dividends-heading" className="text-xl font-bold">{t.dividends}</h2>
          <p className="mt-2 max-w-3xl text-ash">
            {t.dividendsText[0]}{" "}
            <Link className="text-kohat underline" href={localePath(locale, "/investors/announcements#dividends-archive")}>
              {t.dividendsText[1]}
            </Link>
            {t.dividendsText[2]}
          </p>
        </section>
      </div>
    </>
  );
}
