import type { FinancialReport, ReportPeriod } from "@/content/types";

/** "2025-26" → { start: 2025, end: 2026 } */
export function fyYears(fy: string) {
  const start = Number(fy.slice(0, 4));
  return { start, end: start + 1 };
}

export function fyLabel(fy: string) {
  const { start, end } = fyYears(fy);
  return `Financial year ${start}–${String(end).slice(2)}`;
}

/** Title derived from the financial year (July–June), e.g. "Half year ended 31 December 2025". */
export function reportTitle(report: Pick<FinancialReport, "fy" | "period">) {
  const { start, end } = fyYears(report.fy);
  const titles: Record<ReportPeriod, string> = {
    q1: `First quarter ended 30 September ${start}`,
    h1: `Half year ended 31 December ${start}`,
    q3: `Third quarter ended 31 March ${end}`,
    annual: `Annual report, year ended 30 June ${end}`,
  };
  return titles[report.period];
}

export function latestOf(reports: FinancialReport[], kind: "annual" | "interim") {
  return reports.find((r) => (kind === "annual" ? r.period === "annual" : r.period !== "annual"));
}
