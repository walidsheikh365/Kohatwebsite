import type { Metadata } from "next";
import Link from "next/link";
import { DocRow } from "@/components/DocRow";
import { EnglishOnly } from "@/components/EnglishOnly";
import { PageHeader } from "@/components/PageHeader";
import { board, committeeNameUr, committees, corporateInfo, roleUr } from "@/content/company";
import { complianceStatement, governanceDocuments } from "@/content/investors";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/investors/governance", {
    en: {
      title: "Corporate Governance",
      description:
        "Kohat Cement board of directors, audit and HR & remuneration committees, code of conduct, policies, committee terms of reference and statement of compliance.",
    },
    ur: {
      title: "کارپوریٹ گورننس",
      description:
        "کوہاٹ سیمنٹ کا بورڈ آف ڈائریکٹرز، آڈٹ اور ایچ آر و معاوضہ کمیٹیاں، ضابطۂ اخلاق، پالیسیاں، کمیٹیوں کے ٹرمز آف ریفرنس اور تعمیل کا بیان۔",
    },
  });
}

const copy: Localized<{
  eyebrow: string;
  title: string;
  intro: string;
  board: string;
  director: string;
  category: string;
  boardNote: [string, string, string];
  committees: string;
  auditors: string;
  auditorsText: string;
  docs: string;
  compliance: string;
}> = {
  en: {
    eyebrow: "Investor relations",
    title: "Corporate governance",
    intro:
      "We recognise the importance of good corporate governance and aim to communicate openly and act in line with legal, corporate and ethical standards.",
    board: "Board of Directors",
    director: "Director",
    category: "Category",
    boardNote: [
      "Directors were elected on 28 June 2025 for a three-year term. Detailed profiles are linked from each name.",
      "More about our leadership",
      ".",
    ],
    committees: "Board committees",
    auditors: "External auditors",
    auditorsText: `${corporateInfo.auditors}, appointed in 2025. The auditors are appointed for one year at each annual general meeting and report their findings to the Audit Committee.`,
    docs: "Policies and terms of reference",
    compliance: "Statement of compliance",
  },
  ur: {
    eyebrow: "سرمایہ کاروں سے تعلقات",
    title: "کارپوریٹ گورننس",
    intro:
      "ہم اچھی کارپوریٹ گورننس کی اہمیت کو تسلیم کرتے ہیں اور کھلے رابطے اور قانونی، کارپوریٹ اور اخلاقی معیارات کے مطابق عمل کرنے کی کوشش کرتے ہیں۔",
    board: "بورڈ آف ڈائریکٹرز",
    director: "ڈائریکٹر",
    category: "زمرہ",
    boardNote: [
      "ڈائریکٹرز 28 جون 2025 کو تین سال کی مدت کے لیے منتخب ہوئے۔ ہر نام کے ساتھ تفصیلی پروفائل (انگریزی) کا لنک موجود ہے۔",
      "ہماری قیادت کے بارے میں مزید",
      "۔",
    ],
    committees: "بورڈ کمیٹیاں",
    auditors: "بیرونی آڈیٹرز",
    auditorsText:
      "اے ایف فرگوسن اینڈ کمپنی، چارٹرڈ اکاؤنٹنٹس، 2025 میں مقرر ہوئے۔ آڈیٹرز ہر سالانہ عام اجلاس میں ایک سال کے لیے مقرر کیے جاتے ہیں اور اپنی رپورٹ آڈٹ کمیٹی کو پیش کرتے ہیں۔",
    docs: "پالیسیاں اور ٹرمز آف ریفرنس (انگریزی)",
    compliance: "تعمیل کا بیان (انگریزی)",
  },
};

export default async function GovernancePage() {
  const locale = await getLocale();
  const t = copy[locale];
  const ur = locale === "ur";
  return (
    <>
      <PageHeader tone="formal" eyebrow={t.eyebrow} title={t.title} intro={t.intro} />
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 lg:grid-cols-2">
        <section aria-labelledby="board-h" className="rounded-xl border border-black/10 bg-white p-6">
          <h2 id="board-h" className="text-xl font-bold">{t.board}</h2>
          <div className="mt-4 overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col" className="rtl:!text-right">{t.director}</th>
                  <th scope="col" className="rtl:!text-right">{t.category}</th>
                </tr>
              </thead>
              <tbody>
                {board.map((d) => (
                  <tr key={d.name}>
                    <th scope="row" className="font-normal rtl:!text-right">
                      <a lang="en" dir="ltr" className="font-sans hover:text-kohat hover:underline" href={d.profile} target="_blank" rel="noopener noreferrer">
                        {d.name}
                      </a>
                    </th>
                    <td className="rtl:!text-right">{ur ? roleUr[d.role] ?? d.role : d.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-ash">
            {t.boardNote[0]}{" "}
            <Link className="text-kohat underline" href={localePath(locale, "/about#leadership")}>{t.boardNote[1]}</Link>
            {t.boardNote[2]}
          </p>
        </section>

        <section aria-labelledby="committees-h" className="rounded-xl border border-black/10 bg-white p-6">
          <h2 id="committees-h" className="text-xl font-bold">{t.committees}</h2>
          {committees.map((c) => (
            <div key={c.name} className="mt-4">
              <h3 className="font-semibold">{ur ? committeeNameUr[c.name] ?? c.name : c.name}</h3>
              <ul className="mt-2 text-sm">
                {c.members.map((m) => (
                  <li key={m.name} className="flex justify-between gap-4 border-b border-black/5 py-1.5">
                    <span lang="en" dir="ltr" className="font-sans">{m.name}</span>
                    <span className="text-ash">{ur ? roleUr[m.role] ?? m.role : m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <h3 className="mt-6 font-semibold">{t.auditors}</h3>
          <p className="mt-1 text-sm text-ash">{t.auditorsText}</p>
        </section>

        <section aria-labelledby="docs-h" className="rounded-xl border border-black/10 bg-white p-6 lg:col-span-2">
          <h2 id="docs-h" className="text-xl font-bold">{t.docs}</h2>
          <EnglishOnly locale={locale}>
            <ul className="mt-3 grid gap-x-10 md:grid-cols-2">
              {governanceDocuments.map((d) => (
                <DocRow key={d.url} doc={d} />
              ))}
            </ul>
          </EnglishOnly>
          <h3 className="mt-8 font-semibold">{t.compliance}</h3>
          <EnglishOnly locale={locale}>
            <ul className="mt-1">
              <DocRow doc={complianceStatement} />
            </ul>
          </EnglishOnly>
        </section>
      </div>
    </>
  );
}
