import { csrCumulative, csrCumulativeAll, csrHistory } from "@/content/sustainability";
import type { Locale, Localized } from "@/i18n/config";

const copy: Localized<{
  title: string;
  lead: (total: string) => string;
  csr: string;
  donations: string;
  note: (all: string) => string;
  aria: string;
}> = {
  en: {
    title: "Year by year",
    lead: (total) => `PKR ${total} million on CSR from FY2020 to FY2026 (PKR million per year):`,
    csr: "Reported CSR spending",
    donations: "Donations only (earlier reports)",
    note: (all) =>
      `Before FY2020 the annual reports show only the "Donations" line, which leaves out most community spending, so those years are not in the headline total. Including them, the total since FY2009 is at least PKR ${all} million. Financial years end 30 June. Source: annual reports FY2010 to FY2026.`,
    aria: "Bar chart of CSR spending by financial year, FY2009 to FY2026",
  },
  ur: {
    title: "سال بہ سال",
    lead: (total) => `مالی سال 2020 سے 2026 تک سماجی بہبود (CSR) پر ${total} ملین روپے (ملین روپے فی سال):`,
    csr: "رپورٹ شدہ سی ایس آر اخراجات",
    donations: "صرف عطیات (پرانی رپورٹس)",
    note: (all) =>
      `مالی سال 2020 سے پہلے کی سالانہ رپورٹس میں صرف "عطیات" کی رقم درج ہے، جس میں کمیونٹی کے زیادہ تر اخراجات شامل نہیں، اس لیے یہ سال مجموعی رقم میں شامل نہیں کیے گئے۔ انہیں ملا کر مالی سال 2009 سے کل رقم کم از کم ${all} ملین روپے ہے۔ مالی سال 30 جون کو ختم ہوتا ہے۔ ماخذ: سالانہ رپورٹس مالی سال 2010 تا 2026۔`,
    aria: "مالی سال 2009 سے 2026 تک سی ایس آر اخراجات کا چارٹ",
  },
};

const fmt = (n: number) => n.toLocaleString("en-US", { maximumFractionDigits: 0 });

/** CSR spending per financial year with the cumulative total. */
export function CsrHistory({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const max = Math.max(...csrHistory.map((r) => r.value));
  return (
    <div className="rounded-3xl bg-white p-6 md:p-8">
      <h3 className="text-xl font-bold">{t.title}</h3>
      <p className="mt-2 text-ash">{t.lead(fmt(csrCumulative))}</p>
      {/* Bars stay left-to-right (oldest first) in both languages, like a standard time axis. */}
      <div dir="ltr" role="img" aria-label={t.aria} className="mt-6 flex h-48 items-end gap-1 font-sans">
        {csrHistory.map((r) => (
          <div key={r.fy} className="flex h-full min-w-0 flex-1 flex-col items-center gap-1">
            {/* Bar heights are relative to this area only; the value label sits just above each bar. */}
            <div className="relative w-full flex-1 pt-4">
              <div
                className={`absolute inset-x-0 bottom-0 rounded-t ${r.donationsOnly ? "bg-kohat/30" : "bg-kohat"}`}
                style={{ height: `calc(${Math.max(r.value / max, 0.01)} * (100% - 1rem))` }}
                title={`FY${r.fy}: PKR ${r.value.toFixed(2)}m`}
              >
                {r.value >= 10 ? (
                  <span className="absolute inset-x-0 -top-4 text-center text-[10px] font-semibold tabular-nums text-ash">{fmt(r.value)}</span>
                ) : null}
              </div>
            </div>
            <span className="text-[10px] text-ash">{String(r.fy).slice(2)}</span>
          </div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-ash">
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-kohat" />{t.csr}</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-kohat/30" />{t.donations}</li>
      </ul>
      <p className="mt-4 text-xs text-ash">{t.note(fmt(csrCumulativeAll))}</p>
    </div>
  );
}
