import { describe, expect, it } from "vitest";
import { latestOf, reportTitle } from "./reports";

describe("reportTitle", () => {
  it("derives period-end dates from the July–June financial year", () => {
    expect(reportTitle({ fy: "2025-26", period: "q1" })).toBe("First quarter ended 30 September 2025");
    expect(reportTitle({ fy: "2025-26", period: "h1" })).toBe("Half year ended 31 December 2025");
    expect(reportTitle({ fy: "2025-26", period: "q3" })).toBe("Third quarter ended 31 March 2026");
    expect(reportTitle({ fy: "2025-26", period: "annual" })).toBe("Annual report, year ended 30 June 2026");
  });

  it("handles the decade rollover", () => {
    expect(reportTitle({ fy: "2009-10", period: "annual" })).toBe("Annual report, year ended 30 June 2010");
  });
});

describe("latestOf", () => {
  const reports = [
    { fy: "2026-27", period: "q1" as const, url: "a" },
    { fy: "2025-26", period: "annual" as const, url: "b" },
  ];
  it("picks the newest annual and newest interim report", () => {
    expect(latestOf(reports, "annual")?.url).toBe("b");
    expect(latestOf(reports, "interim")?.url).toBe("a");
  });
});
