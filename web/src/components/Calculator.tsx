"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { arrow, localePath, type Locale, type Localized } from "@/i18n/config";
import { estimateBags, JOBS, type JobType } from "@/lib/calculator";
import { Elephant } from "./Elephant";

const MAX_BAG_ICONS = 40;

function Bag({ delay }: { delay: number }) {
  return (
    <svg viewBox="0 0 24 30" className="bag-drop h-7 w-6" style={{ animationDelay: `${delay}ms` }} aria-hidden>
      <path d="M3 4 L21 4 L22 27 Q12 30 2 27 Z" fill="#c8102e" />
      <path d="M3 4 L21 4 L20 8 L4 8 Z" fill="#9e0c24" />
      <circle cx="12" cy="17" r="4.5" fill="#fff" />
    </svg>
  );
}

const copy: Localized<{
  jobs: Record<JobType, { label: string; hint: string }>;
  building: string;
  area: string;
  thickness: string;
  note: string;
  needAbout: string;
  bags: (n: number) => string;
  more: (n: string) => string;
  dealer: string;
  tips: [string, string, string, string, string];
}> = {
  en: {
    jobs: Object.fromEntries(JOBS.map((j) => [j.id, { label: j.label, hint: j.hint }])) as Record<JobType, { label: string; hint: string }>,
    building: "What are you building?",
    area: "Area (sq ft)",
    thickness: "Thickness (inches)",
    note: "A rough estimate using common site rules of thumb for 50 kg bags. Mixes, wastage and site conditions vary. Always confirm quantities with your engineer or contractor.",
    needAbout: "You'll need about",
    bags: (n) => (n === 1 ? "bag" : "bags"),
    more: (n) => `+${n} more`,
    dealer: "Find a dealer near you",
    tips: [
      "Tell me the size of the job and I'll count the bags.",
      "A small job. Buy one or two extra bags to be safe.",
      "Ask your dealer about delivery to site.",
      "That's a proper build. Plan deliveries in batches so cement stays fresh and dry.",
      "That's a big pour! Talk to our sales team about bulk supply.",
    ],
  },
  ur: {
    jobs: {
      slab: { label: "چھت کا سلیب / بیم", hint: "سریے والا کنکریٹ، مکسچر 1:2:4" },
      floor: { label: "فرش کی بنیاد", hint: "سادہ کنکریٹ، مکسچر 1:4:8" },
      plaster: { label: "دیوار کا پلستر", hint: "سیمنٹ اور ریت 1:4، آدھا انچ موٹا" },
      wall: { label: "اینٹوں کی دیوار (9 انچ)", hint: "1:6 مسالے کے ساتھ اینٹوں کا کام" },
    },
    building: "آپ کیا تعمیر کر رہے ہیں؟",
    area: "رقبہ (مربع فٹ)",
    thickness: "موٹائی (انچ)",
    note: "یہ 50 کلو بوری کے حساب سے عام تعمیراتی اصولوں پر مبنی ایک اندازہ ہے۔ مکسچر، ضیاع اور سائٹ کے حالات مختلف ہو سکتے ہیں۔ مقدار کی تصدیق ہمیشہ اپنے انجینئر یا ٹھیکیدار سے کریں۔",
    needAbout: "آپ کو تقریباً ضرورت ہوگی",
    bags: () => "بوریاں",
    more: (n) => `+${n} مزید`,
    dealer: "اپنے قریب ڈیلر تلاش کریں",
    tips: [
      "کام کا سائز بتائیں، میں بوریاں گن دوں گا۔",
      "چھوٹا کام ہے۔ احتیاطاً ایک دو بوریاں زیادہ خرید لیں۔",
      "سائٹ تک ترسیل کے لیے اپنے ڈیلر سے بات کریں۔",
      "یہ اچھی خاصی تعمیر ہے۔ ترسیل قسطوں میں منگوائیں تاکہ سیمنٹ تازہ اور خشک رہے۔",
      "یہ بڑا کام ہے! بلک سپلائی کے لیے ہماری سیلز ٹیم سے بات کریں۔",
    ],
  },
};

function tipIndex(bags: number) {
  if (bags === 0) return 0;
  if (bags <= 10) return 1;
  if (bags <= 60) return 2;
  if (bags <= 300) return 3;
  return 4;
}

export function Calculator({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const uid = useId();
  const [job, setJob] = useState<JobType>("slab");
  const [area, setArea] = useState("1000");
  const [thickness, setThickness] = useState("5");

  const current = JOBS.find((j) => j.id === job)!;
  const bags = estimateBags(job, Number(area), current.defaultThicknessIn === null ? undefined : Number(thickness));

  const chooseJob = (id: JobType) => {
    setJob(id);
    const next = JOBS.find((j) => j.id === id)!;
    if (next.defaultThicknessIn !== null) setThickness(String(next.defaultThicknessIn));
  };

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-30px_rgba(0,0,0,0.35)] lg:grid-cols-[1.1fr_1fr]">
      <div className="p-6 md:p-10">
        <fieldset>
          <legend className="text-sm font-semibold">{t.building}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {JOBS.map((j) => (
              <label
                key={j.id}
                className="cursor-pointer rounded-full border-2 border-ink/15 px-4 py-2 text-sm font-semibold transition hover:border-ink has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-sun"
              >
                <input type="radio" name={`${uid}-job`} value={j.id} checked={job === j.id} onChange={() => chooseJob(j.id)} className="sr-only" />
                {t.jobs[j.id].label}
              </label>
            ))}
          </div>
          <p className="mt-2 text-xs text-ash">{t.jobs[current.id].hint}</p>
        </fieldset>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="text-sm font-semibold">{t.area}</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={area}
              onChange={(e) => setArea(e.target.value)}
              className="mt-1 w-full rounded-xl border-2 border-ink/15 bg-concrete-light px-4 py-3 text-lg font-semibold focus:border-ink focus:outline-none"
            />
          </label>
          {current.defaultThicknessIn !== null ? (
            <label className="block">
              <span className="text-sm font-semibold">{t.thickness}</span>
              <input
                type="number"
                inputMode="decimal"
                min={1}
                max={24}
                value={thickness}
                onChange={(e) => setThickness(e.target.value)}
                className="mt-1 w-full rounded-xl border-2 border-ink/15 bg-concrete-light px-4 py-3 text-lg font-semibold focus:border-ink focus:outline-none"
              />
            </label>
          ) : null}
        </div>

        <p className="mt-6 text-xs leading-relaxed text-ash">
          {t.note}
        </p>
      </div>

      <div className="concrete relative flex flex-col justify-between p-6 md:p-10" aria-live="polite">
        <div>
          <p className="eyebrow text-ash">{t.needAbout}</p>
          <p className="display mt-2 text-7xl font-black text-kohat md:text-8xl">
            {bags.toLocaleString("en-US")}
            <span className="ms-3 text-2xl text-ink md:text-3xl">{t.bags(bags)}</span>
          </p>
          <div className="mt-4 flex min-h-16 flex-wrap gap-1" aria-hidden key={`${job}-${bags}`}>
            {Array.from({ length: Math.min(bags, MAX_BAG_ICONS) }, (_, i) => (
              <Bag key={i} delay={i * 18} />
            ))}
            {bags > MAX_BAG_ICONS ? (
              <span className="self-center ps-2 text-sm font-bold text-ash">{t.more((bags - MAX_BAG_ICONS).toLocaleString("en-US"))}</span>
            ) : null}
          </div>
        </div>

        <div className="mt-8 flex items-end gap-3">
          <Elephant key={bags} className="elephant-bounce h-20 w-24 shrink-0 text-kohat" />
          <div className="relative rounded-2xl bg-white px-4 py-3 text-sm font-medium shadow-sm before:absolute before:-start-2 before:bottom-4 before:h-4 before:w-4 before:rotate-45 before:bg-white">
            {t.tips[tipIndex(bags)]}
          </div>
        </div>
        <Link href={localePath(locale, "/contact#dealers")} className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white hover:bg-kohat">
          {t.dealer} {arrow(locale)}
        </Link>
      </div>
    </div>
  );
}
