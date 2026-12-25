import { financialHighlights, financialYears, ratios, ratiosFootnote } from "@/content/investors";

const fmt = (n: number, decimals = 0) =>
  n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

const [latestYear, previousYear] = [...financialYears].sort().reverse();
const yearClass = (year: string) =>
  year === latestYear ? "year-latest" : year === previousYear ? "year-previous" : "";

export function HighlightsTable() {
  return (
    <div>
      <div className="overflow-x-auto rounded-xl border border-black/10">
        <table className="data-table">
          <caption className="sr-only">Six-year financial highlights, PKR million unless stated</caption>
          <thead>
            <tr>
              <th scope="col">PKR million unless stated</th>
              {financialYears.map((y) => (
                <th key={y} scope="col" className={`num ${yearClass(y)}`}>{y}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {financialHighlights.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.values.map((v, i) => (
                  <td key={i} className={`num ${yearClass(financialYears[i])}`}>{fmt(v)}</td>
                ))}
              </tr>
            ))}
            {ratios.map((row) => (
              <tr key={row.label}>
                <th scope="row">
                  {row.label} <span className="font-normal text-ash">({row.unit})</span>
                </th>
                {row.values.map((v, i) => (
                  <td key={i} className={`num ${yearClass(financialYears[i])}`}>{fmt(v, row.decimals)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ash">Financial year ends 30 June. {ratiosFootnote}</p>
    </div>
  );
}
