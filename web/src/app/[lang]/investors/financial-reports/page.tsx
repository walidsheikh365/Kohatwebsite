import type { Metadata } from "next";
import Link from "next/link";
import { EnglishOnlyNote } from "@/components/EnglishOnly";
import { PageHeader } from "@/components/PageHeader";
import { ReportArchive } from "@/components/ReportArchive";
import { financialReports } from "@/content/reports";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/investors/financial-reports", {
    en: {
      title: "Financial Reports – Annual & Quarterly",
      description: "Kohat Cement annual reports and quarterly financial statements for the last five financial years.",
    },
    ur: {
      title: "مالیاتی رپورٹس – سالانہ اور سہ ماہی",
      description: "کوہاٹ سیمنٹ کی گزشتہ پانچ مالی سالوں کی سالانہ رپورٹس اور سہ ماہی مالیاتی گوشوارے۔",
    },
  });
}

const copy: Localized<{ eyebrow: string; title: string; intro: string; note: string; more: [string, string, string] }> = {
  en: {
    eyebrow: "Investor relations",
    title: "Financial reports",
    intro: "Annual reports and interim financial statements. Our financial year runs from 1 July to 30 June.",
    note: "",
    more: [
      "Annual reports include the directors' report, the chairman's review, the statement of compliance with the Code of Corporate Governance, and audited unconsolidated and consolidated financial statements. Hard copies can be requested free of charge using the form in the",
      "AGM 2026 documents",
      ".",
    ],
  },
  ur: {
    eyebrow: "سرمایہ کاروں سے تعلقات",
    title: "مالیاتی رپورٹس",
    intro: "سالانہ رپورٹس اور عبوری مالیاتی گوشوارے۔ ہمارا مالی سال یکم جولائی سے 30 جون تک ہوتا ہے۔",
    note: "رپورٹس انگریزی زبان میں شائع ہوتی ہیں۔",
    more: [
      "سالانہ رپورٹس میں ڈائریکٹرز رپورٹ، چیئرمین کا جائزہ، کوڈ آف کارپوریٹ گورننس کی تعمیل کا بیان، اور آڈٹ شدہ انفرادی اور مجموعی مالیاتی گوشوارے شامل ہوتے ہیں۔ چھپی ہوئی کاپیاں مفت حاصل کرنے کے لیے",
      "اے جی ایم 2026 کی دستاویزات",
      " میں موجود فارم استعمال کریں۔",
    ],
  },
};

export default async function FinancialReportsPage() {
  const locale = await getLocale();
  const t = copy[locale];
  return (
    <>
      <PageHeader tone="formal" eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="mx-auto max-w-7xl space-y-4 px-5 py-10">
        <EnglishOnlyNote locale={locale} text={t.note} />
        <ReportArchive reports={financialReports} locale={locale} />
        <p className="mt-8 text-sm text-ash">
          {t.more[0]}{" "}
          <Link className="text-kohat underline" href={localePath(locale, "/investors/announcements#agm-2026")}>
            {t.more[1]}
          </Link>
          {t.more[2]}
        </p>
      </div>
    </>
  );
}
