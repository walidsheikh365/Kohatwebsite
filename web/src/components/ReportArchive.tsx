"use client";

import { useMemo, useState } from "react";
import type { FinancialReport, ReportPeriod } from "@/content/types";
import type { Locale, Localized } from "@/i18n/config";
import { fyLabel, reportTitle } from "@/lib/reports";

type Filter = "all" | "annual" | "interim";

const periodOrder: Record<ReportPeriod, number> = { q1: 0, h1: 1, q3: 2, annual: 3 };

/** Even steps from white (Q1) to the brand red (annual), so the year's progress reads at a glance. */
const periodStyle: Record<ReportPeriod, { background: string; dark: boolean }> = {
  q1: { background: "#ffffff", dark: false },
  h1: { background: "#edafb9", dark: false },
  q3: { background: "#da6074", dark: false },
  annual: { background: "var(--color-kohat)", dark: true },
};

const copy: Localized<{
  filters: Record<Filter, string>;
  type: string;
  year: string;
  allYears: string;
  count: (n: number) => string;
  none: string;
}> = {
  en: {
    filters: { all: "All", annual: "Annual", interim: "Quarterly" },
    type: "Report type",
    year: "Financial year",
    allYears: "All years",
    count: (n) => `${n} documents`,
    none: "No reports match these filters.",
  },
  ur: {
    filters: { all: "تمام", annual: "سالانہ", interim: "سہ ماہی" },
    type: "رپورٹ کی قسم",
    year: "مالی سال",
    allYears: "تمام سال",
    count: (n) => `${n} دستاویزات`,
    none: "ان فلٹرز کے مطابق کوئی رپورٹ نہیں ملی۔",
  },
};

export function ReportArchive({ reports, locale = "en" }: { reports: FinancialReport[]; locale?: Locale }) {
  const t = copy[locale];
  const [filter, setFilter] = useState<Filter>("all");
  const [year, setYear] = useState("all");

  const years = useMemo(() => Array.from(new Set(reports.map((r) => r.fy))), [reports]);

  const grouped = useMemo(() => {
    const filtered = reports.filter(
      (r) =>
        (filter === "all" || (filter === "annual" ? r.period === "annual" : r.period !== "annual")) &&
        (year === "all" || r.fy === year),
    );
    const map = new Map<string, FinancialReport[]>();
    for (const r of filtered) map.set(r.fy, [...(map.get(r.fy) ?? []), r]);
    // Within a year, read in reporting order: Q1, half year, Q3, then the annual report.
    return Array.from(map.entries(), ([fy, items]) => [fy, items.toSorted((a, b) => periodOrder[a.period] - periodOrder[b.period])] as const);
  }, [reports, filter, year]);

  return (
    <div>
      <div className="flex flex-wrap items-end gap-4 border-b border-black/10 pb-5">
        <div role="group" aria-label={t.type} className="flex gap-1 rounded-lg bg-concrete p-1">
          {(["all", "annual", "interim"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className="rounded-md px-4 py-2 text-sm font-semibold text-ash aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-sm"
            >
              {t.filters[f]}
            </button>
          ))}
        </div>
        <label className="text-sm font-semibold">
          <span className="me-2">{t.year}</span>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded-lg border border-black/20 bg-white px-3 py-2 font-normal"
          >
            <option value="all">{t.allYears}</option>
            {years.map((fy) => (
              <option key={fy} value={fy}>
                {fy.replace("-", "–")}
              </option>
            ))}
          </select>
        </label>
        <p className="ms-auto text-sm text-ash" aria-live="polite">
          {t.count(grouped.reduce((n, [, items]) => n + items.length, 0))}
        </p>
      </div>

      {grouped.length === 0 ? (
        <p className="py-10 text-ash">{t.none}</p>
      ) : (
        grouped.map(([fy, items]) => (
          <section key={fy} lang="en" dir="ltr" className="border-b border-black/10 py-6 font-sans" aria-labelledby={`fy-${fy}`}>
            <h3 id={`fy-${fy}`} className="text-lg font-bold">{fyLabel(fy)}</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {items.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ background: periodStyle[r.period].background }}
                    className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 transition hover:border-ink hover:shadow-md ${
                      periodStyle[r.period].dark ? "border-transparent text-white" : "border-black/10"
                    }`}
                  >
                    <span>
                      <span className="block font-medium">{reportTitle(r)}</span>
                      <span className={`text-xs ${periodStyle[r.period].dark ? "text-white/85" : "text-ink/70"}`}>
                        {r.period === "annual" ? "Annual report" : "Interim financial statements"}
                      </span>
                    </span>
                    <span
                      className={`shrink-0 rounded border px-2 py-0.5 text-[11px] font-bold ${
                        periodStyle[r.period].dark ? "border-white/60 text-white" : "border-ink/30 text-ink/70"
                      }`}
                    >
                      PDF
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
