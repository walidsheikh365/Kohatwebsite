import { shareholdingCategories, shareInfo } from "@/content/investors";
import type { Locale, Localized } from "@/i18n/config";
import { EnglishOnly } from "./EnglishOnly";

const AR_PATTERN = "https://www.kohatcement.com/pdf_files/reports/639264929004034218_Kohat_Cement_AR_2026.pdf#page=216";
const n = (v: number) => v.toLocaleString("en-US");

const copy: Localized<{ title: string; issued: string; float: string; asAt: string; pdf: string }> = {
  en: {
    title: "Shareholding",
    issued: "Shares in issue",
    float: "Free float",
    asAt: `Ordinary shares of ${shareInfo.faceValue} each, at ${shareInfo.freeFloatDate}`,
    pdf: "Full pattern of shareholding (PDF)",
  },
  ur: {
    title: "حصص داری",
    issued: "جاری شدہ حصص",
    float: "فری فلوٹ",
    asAt: "2 روپے فی حصص کے عام حصص، 30 جون 2026 تک",
    pdf: "حصص داری کا مکمل ڈھانچہ (PDF، انگریزی)",
  },
};

/** Free float and pattern of shareholding, which SECP SRO 634(I)/2014 requires listed companies to publish. */
export function Shareholding({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const floatPct = ((shareInfo.freeFloat / shareInfo.totalShares) * 100).toFixed(1);
  return (
    <section id="shareholding" className="scroll-mt-28" aria-labelledby="shareholding-heading">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="shareholding-heading" className="text-2xl font-bold">{t.title}</h2>
        <a href={AR_PATTERN} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-kohat hover:underline">
          {t.pdf}
        </a>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-[18rem_1fr]">
        <dl className="grid content-start gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <dt className="eyebrow text-ash">{t.issued}</dt>
            <dd className="mt-2 font-sans text-xl font-bold tabular-nums">{n(shareInfo.totalShares)}</dd>
          </div>
          <div className="rounded-xl border border-black/10 bg-white p-5">
            <dt className="eyebrow text-ash">{t.float}</dt>
            <dd className="mt-2 font-sans text-xl font-bold tabular-nums">
              {n(shareInfo.freeFloat)} <span className="text-base font-semibold text-ash">({floatPct}%)</span>
            </dd>
            <dd className="mt-1 text-xs text-ash">{t.asAt}</dd>
          </div>
        </dl>
        <EnglishOnly locale={locale} className="overflow-x-auto rounded-xl border border-black/10">
          <table className="data-table">
            <caption className="sr-only">Pattern of shareholding at 30 June 2026</caption>
            <thead>
              <tr>
                <th scope="col">Category of shareholder</th>
                <th scope="col" className="num">Shares held</th>
                <th scope="col" className="num">%</th>
              </tr>
            </thead>
            <tbody>
              {shareholdingCategories.map((c) => (
                <tr key={c.label}>
                  <th scope="row" className="font-normal">{c.label}</th>
                  <td className="num">{n(c.shares)}</td>
                  <td className="num">{c.pct.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </EnglishOnly>
      </div>
    </section>
  );
}
