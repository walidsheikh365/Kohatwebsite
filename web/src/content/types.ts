export type ReportPeriod = "q1" | "h1" | "q3" | "annual";

export interface FinancialReport {
  /** Financial year, e.g. "2025-26" (July to June). */
  fy: string;
  period: ReportPeriod;
  url: string;
}

export interface DocumentLink {
  title: string;
  url: string;
  /** ISO date (YYYY-MM-DD) the document was published, when known. */
  date?: string;
  kind?: "pdf" | "page" | "external";
}

export interface AnnouncementGroup {
  id: string;
  title: string;
  category: "general-meetings" | "elections" | "briefings" | "dividends";
  /** ISO date of the most recent item in the group. */
  date: string;
  summary?: string;
  documents: DocumentLink[];
}
