import type { Locale } from "@/i18n/config";
import { countryPaths, disputedKashmirPath, MAP_BOUNDS, MAP_HEIGHT, MAP_WIDTH, riverPaths } from "@/content/regionMapGeo";

const project = (lat: number, lon: number) => ({
  x: (lon - MAP_BOUNDS.lon0) * MAP_BOUNDS.k * MAP_BOUNDS.scale,
  y: (MAP_BOUNDS.lat1 - lat) * MAP_BOUNDS.scale,
});

type Side = "left" | "right" | "above" | "below-left";

const places: { name: string; sub: string; ur: [string, string]; lat: number; lon: number; side: Side; plant?: boolean }[] = [
  { name: "Kohat", sub: "Plant", ur: ["کوہاٹ", "پلانٹ"], lat: 33.58, lon: 71.44, side: "below-left", plant: true },
  { name: "Peshawar", sub: "Sales office", ur: ["پشاور", "سیلز آفس"], lat: 34.01, lon: 71.58, side: "above" },
  { name: "Rawalpindi", sub: "Sales office", ur: ["راولپنڈی", "سیلز آفس"], lat: 33.6, lon: 73.05, side: "right" },
  { name: "Lahore", sub: "Head office", ur: ["لاہور", "ہیڈ آفس"], lat: 31.55, lon: 74.34, side: "right" },
  { name: "Kabul", sub: "Export market", ur: ["کابل", "برآمدی منڈی"], lat: 34.53, lon: 69.17, side: "left" },
];

const countryLabels = [
  { name: "PAKISTAN", ur: "پاکستان", lat: 30.4, lon: 69.6 },
  { name: "AFGHANISTAN", ur: "افغانستان", lat: 35.6, lon: 67.6 },
  { name: "INDIA", ur: "بھارت", lat: 30.0, lon: 75.6 },
];

const halo = { stroke: "#fff", strokeWidth: 4, strokeLinejoin: "round" as const, paintOrder: "stroke" };

function labelPosition(side: Side, r: number) {
  if (side === "below-left") return { x: -4, y1: r + 18, y2: r + 32, anchor: "end" as const };
  if (side === "above") return { x: 0, y1: -r - 22, y2: -r - 8, anchor: "middle" as const };
  const x = side === "right" ? r + 7 : -(r + 7);
  return { x, y1: -1, y2: 14, anchor: side === "right" ? ("start" as const) : ("end" as const) };
}

/** Map of northern Pakistan showing where Kohat Cement is made and sold. Borders: Natural Earth. */
export function RegionMap({ locale = "en" }: { locale?: Locale }) {
  const ur = locale === "ur";
  const plant = places.find((p) => p.plant)!;
  const origin = project(plant.lat, plant.lon);
  return (
    <svg viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`} direction="ltr" className="h-auto w-full rounded-2xl" role="img" aria-labelledby="region-map-title">
      <title id="region-map-title">
        {ur
          ? "نقشہ: کوہاٹ پلانٹ، پشاور، راولپنڈی اور لاہور کے دفاتر، اور افغانستان کو برآمدات"
          : "Map showing the Kohat plant and offices in Peshawar, Rawalpindi and Lahore, with exports to Afghanistan"}
      </title>
      <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#e8e5df" />
      {Object.entries(countryPaths).map(([iso, d]) => (
        <path
          key={iso}
          d={d}
          fill={iso === "PAK" ? "#fff" : "#e8e5df"}
          stroke={iso === "PAK" ? "#a8a49c" : "#cfcac1"}
          strokeWidth={iso === "PAK" ? 1.5 : 1}
          strokeLinejoin="round"
        />
      ))}
      <path d={disputedKashmirPath} fill="#f4f2ef" stroke="#a8a49c" strokeWidth="1" strokeDasharray="4 3" strokeLinejoin="round">
        <title>{ur ? "متنازع علاقہ (بھارت کے زیرِ انتظام کشمیر)" : "Disputed territory (Indian-administered Kashmir)"}</title>
      </path>
      {riverPaths.map((r, i) => (
        <path key={i} d={r.d} fill="none" stroke="#8fbcd4" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {countryLabels.map((c) => {
        const q = project(c.lat, c.lon);
        return (
          <text key={c.name} x={q.x} y={q.y} textAnchor="middle" className={ur ? "fill-ash/70 font-urdu text-[14px]" : "fill-ash/60 text-[13px] font-bold tracking-[0.25em]"}>
            {ur ? c.ur : c.name}
          </text>
        );
      })}
      {places
        .filter((p) => !p.plant)
        .map((p) => {
          const q = project(p.lat, p.lon);
          return (
            <line
              key={p.name}
              x1={origin.x}
              y1={origin.y}
              x2={q.x}
              y2={q.y}
              stroke="#c8102e"
              strokeWidth="2"
              strokeDasharray="5 5"
              opacity="0.75"
            />
          );
        })}
      {places.map((p) => {
        const q = project(p.lat, p.lon);
        const r = p.plant ? 9 : 5.5;
        const l = labelPosition(p.side, r);
        return (
          <g key={p.name} transform={`translate(${q.x} ${q.y})`}>
            {p.plant ? <circle r="18" fill="#c8102e" opacity="0.15" /> : null}
            <circle r={r} fill={p.plant ? "#c8102e" : "#1b1b1a"} stroke="#fff" strokeWidth="2.5" />
            <text x={l.x} y={l.y1} textAnchor={l.anchor} className={ur ? "fill-ink font-urdu text-[14px] font-bold" : "fill-ink text-[14px] font-bold"} {...halo}>
              {ur ? p.ur[0] : p.name}
            </text>
            <text x={l.x} y={l.y2} textAnchor={l.anchor} className={ur ? "fill-ash font-urdu text-[11px]" : "fill-ash text-[11px]"} {...halo}>
              {ur ? p.ur[1] : p.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
