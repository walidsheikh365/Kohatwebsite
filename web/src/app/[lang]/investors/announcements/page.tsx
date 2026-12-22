import type { Metadata } from "next";
import { DocRow, formatDate } from "@/components/DocRow";
import { EnglishOnly, EnglishOnlyNote } from "@/components/EnglishOnly";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/content/company";
import { announcementGroups, financialCalendar } from "@/content/investors";
import type { Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/investors/announcements", {
    en: {
      title: "Announcements & General Meetings",
      description:
        "Kohat Cement notices of general meetings, proxy forms, ballot papers, voting results, director elections, corporate briefings and the financial calendar.",
    },
    ur: {
      title: "اعلانات اور عام اجلاس",
      description:
        "کوہاٹ سیمنٹ کے عام اجلاسوں کے نوٹسز، پراکسی فارم، بیلٹ پیپر، ووٹنگ کے نتائج، ڈائریکٹرز کے انتخابات، کارپوریٹ بریفنگز اور مالیاتی کیلنڈر۔",
    },
  });
}

const categoryLabel = {
  "general-meetings": "General meeting",
  elections: "Election of directors",
  briefings: "Corporate briefing",
  dividends: "Dividends",
} as const;

const copy: Localized<{
  eyebrow: string;
  title: string;
  intro: [string, string, string];
  note: string;
  calendar: string;
  calendarNote: string;
}> = {
  en: {
    eyebrow: "Investor relations",
    title: "Announcements & meetings",
    intro: [
      "Documents for each meeting and event are grouped together. The complete record of our stock exchange filings is available on the",
      "Pakistan Stock Exchange",
      ".",
    ],
    note: "",
    calendar: "Financial calendar",
    calendarNote: "Tentative dates, as published in the Annual Report 2026.",
  },
  ur: {
    eyebrow: "سرمایہ کاروں سے تعلقات",
    title: "اعلانات اور اجلاس",
    intro: [
      "ہر اجلاس اور تقریب کی دستاویزات ایک جگہ جمع کی گئی ہیں۔ اسٹاک ایکسچینج میں جمع کرائی گئی ہماری تمام دستاویزات کا مکمل ریکارڈ",
      "پاکستان اسٹاک ایکسچینج",
      " پر دستیاب ہے۔",
    ],
    note: "اعلانات اور دستاویزات انگریزی زبان میں جاری کی جاتی ہیں۔",
    calendar: "مالیاتی کیلنڈر",
    calendarNote: "متوقع تاریخیں، جیسا کہ سالانہ رپورٹ 2026 میں شائع ہوئیں۔",
  },
};

export default async function AnnouncementsPage() {
  const locale = await getLocale();
  const t = copy[locale];
  return (
    <>
      <PageHeader
        tone="formal"
        eyebrow={t.eyebrow}
        title={t.title}
        intro={
          <>
            {t.intro[0]}{" "}
            <a href={company.psxUrl} target="_blank" rel="noopener noreferrer" className="text-kohat underline">
              {t.intro[1]}
            </a>
            {t.intro[2]}
          </>
        }
      />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-10 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <EnglishOnlyNote locale={locale} text={t.note} />
          <EnglishOnly locale={locale} className="space-y-6">
            {announcementGroups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28 rounded-xl border border-black/10 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-wide text-ash">
                  {categoryLabel[g.category]} · {formatDate(g.date)}
                </p>
                <h2 id={`${g.id}-h`} className="mt-1 text-xl font-bold">{g.title}</h2>
                {g.summary ? <p className="mt-1 text-sm text-ash">{g.summary}</p> : null}
                <ul className="mt-4">
                  {g.documents.map((d) => (
                    <DocRow key={d.url} doc={d} />
                  ))}
                </ul>
              </section>
            ))}
          </EnglishOnly>
        </div>

        <aside aria-labelledby="calendar-heading" className="h-fit rounded-xl border border-black/10 bg-white p-6 lg:sticky lg:top-28">
          <h2 id="calendar-heading" className="text-lg font-bold">{t.calendar}</h2>
          <p className="mt-1 text-xs text-ash">{t.calendarNote}</p>
          <EnglishOnly locale={locale}>
            <ol className="mt-4 space-y-4">
              {financialCalendar.map((e) => (
                <li key={e.event} className="flex gap-3">
                  <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${e.status === "upcoming" ? "bg-kohat" : "bg-black/20"}`} />
                  <span>
                    <span className="block text-sm font-semibold">{e.event}</span>
                    <span className="text-sm text-ash">
                      {e.date}
                      {e.status === "held" ? " · held" : ""}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </EnglishOnly>
        </aside>
      </div>
    </>
  );
}
