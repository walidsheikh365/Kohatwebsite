import { company, corporateInfo } from "@/content/company";
import type { Locale, Localized } from "@/i18n/config";

const copy: Localized<{
  title: string;
  rows: [string, string][];
  associated: string;
  associatedNotes: string[];
  bankers: string;
}> = {
  en: {
    title: "Corporate information",
    rows: [
      ["Company", company.name],
      ["Status", "Public limited company listed on the Pakistan Stock Exchange (symbol KOHC)"],
      ["Incorporated", `${company.incorporated}, under the Companies Act 1913 (now Companies Act 2017)`],
      ["Company registration number (CUIN)", company.cuin],
      ["National tax number", company.ntn],
      ["Principal business", corporateInfo.permissibleBusiness],
      ["Company secretary", corporateInfo.companySecretary],
      ["Auditors", corporateInfo.auditors],
      ["Legal advisor", corporateInfo.legalAdvisor],
      ["Share registrar", `${corporateInfo.registrar.name}, ${corporateInfo.registrar.address}`],
    ],
    associated: "Associated companies",
    associatedNotes: corporateInfo.associatedCompanies.map((a) => a.note),
    bankers: "Bankers",
  },
  ur: {
    title: "کارپوریٹ معلومات",
    rows: [
      ["کمپنی", `${company.nameUr} (${company.name})`],
      ["حیثیت", "پاکستان اسٹاک ایکسچینج پر درج پبلک لمیٹڈ کمپنی (علامت KOHC)"],
      ["قیام", `${company.incorporated}، کمپنیز ایکٹ 1913 کے تحت (اب کمپنیز ایکٹ 2017)`],
      ["کمپنی رجسٹریشن نمبر (CUIN)", company.cuin],
      ["نیشنل ٹیکس نمبر", company.ntn],
      ["بنیادی کاروبار", "سیمنٹ کی تیاری اور فروخت، بشمول آرڈینری پورٹ لینڈ گرے سیمنٹ اور سفید سیمنٹ، اور کمپنی کے میمورنڈم آف ایسوسی ایشن کے تحت اجازت یافتہ متعلقہ سرگرمیاں۔"],
      ["کمپنی سیکرٹری", corporateInfo.companySecretary],
      ["آڈیٹرز", corporateInfo.auditors],
      ["قانونی مشیر", corporateInfo.legalAdvisor],
      ["شیئر رجسٹرار", `${corporateInfo.registrar.name}, ${corporateInfo.registrar.address}`],
    ],
    associated: "متعلقہ کمپنیاں",
    associatedNotes: ["ہولڈنگ کمپنی، 60.09%", "مکمل ملکیتی ذیلی کمپنی، رئیل اسٹیٹ (قیام اگست 2025)"],
    bankers: "بینکرز",
  },
};

export function CorporateInformation({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section id="corporate-information" className="scroll-mt-28 pb-6" aria-labelledby="info-heading">
      <h2 id="info-heading" className="text-2xl font-bold">{t.title}</h2>
      <dl className="mt-5 grid gap-x-10 gap-y-6 rounded-xl border border-black/10 bg-white p-6 md:grid-cols-2 md:p-8">
        {t.rows.map(([k, v]) => (
          <div key={k}>
            <dt className="eyebrow text-ash">{k}</dt>
            <dd className="mt-1 font-medium">{v}</dd>
          </div>
        ))}
        <div>
          <dt className="eyebrow text-ash">{t.associated}</dt>
          <dd className="mt-1 space-y-1 font-medium">
            {corporateInfo.associatedCompanies.map((a, i) => (
              <p key={a.name}>
                <span lang="en" dir="ltr" className="font-sans">{a.name}</span>{" "}
                <span className="font-normal text-ash">({t.associatedNotes[i]})</span>
              </p>
            ))}
          </dd>
        </div>
        <div>
          <dt className="eyebrow text-ash">{t.bankers}</dt>
          <dd lang="en" dir="ltr" className="mt-1 font-sans text-sm text-ash rtl:text-right">{corporateInfo.bankers.join(" · ")}</dd>
        </div>
      </dl>
    </section>
  );
}
