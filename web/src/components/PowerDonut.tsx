import type { Locale, Localized } from "@/i18n/config";

const segments = [
  { label: { en: "Renewable sources", ur: "قابلِ تجدید ذرائع" }, value: 43.6, color: "#84cc16" },
  { label: { en: "National grid", ur: "قومی گرڈ" }, value: 52.2, color: "#5c5a55" },
  { label: { en: "Other captive", ur: "دیگر اپنی پیداوار" }, value: 4.2, color: "#c8102e" },
];

const copy: Localized<{ aria: string; source: string }> = {
  en: {
    aria: "FY2026 power mix: renewable 43.6%, national grid 52.2%, other captive 4.2%",
    source: "Share of power consumed, FY2026. Source: Corporate Briefing FY2026.",
  },
  ur: {
    aria: "مالی سال 2026 میں بجلی کے ذرائع: قابلِ تجدید 43.6%، قومی گرڈ 52.2%، دیگر اپنی پیداوار 4.2%",
    source: "مالی سال 2026 میں استعمال ہونے والی بجلی کا تناسب۔ ماخذ: کارپوریٹ بریفنگ مالی سال 2026۔",
  },
};

/** FY2026 power mix (Corporate Briefing FY2026). */
export function PowerDonut({ locale = "en" }: { locale?: Locale }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  const arcs = segments.map((s, i) => ({
    ...s,
    len: (s.value / 100) * c,
    offset: segments.slice(0, i).reduce((sum, p) => sum + (p.value / 100) * c, 0),
  }));
  return (
    <figure className="flex flex-col items-center gap-6 sm:flex-row">
      <svg viewBox="0 0 200 200" className="h-56 w-56 shrink-0 -rotate-90" role="img" aria-label={copy[locale].aria}>
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="34" />
        {arcs.map((a) => (
          <circle
            key={a.label.en}
            cx="100"
            cy="100"
            r={r}
            fill="none"
            stroke={a.color}
            strokeWidth="34"
            strokeDasharray={`${a.len} ${c - a.len}`}
            strokeDashoffset={-a.offset}
          />
        ))}
      </svg>
      <figcaption>
        <ul className="space-y-3">
          {segments.map((s) => (
            <li key={s.label.en} className="flex items-center gap-3">
              <span className="h-4 w-4 rounded-sm" style={{ background: s.color }} />
              <span dir="ltr" className="w-20 font-display text-2xl font-black">{s.value}%</span>
              <span className="text-sm text-white/75">{s.label[locale]}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-white/50">{copy[locale].source}</p>
      </figcaption>
    </figure>
  );
}
