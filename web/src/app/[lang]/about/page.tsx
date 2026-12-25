import type { Metadata } from "next";
import Image from "next/image";
import { Elephant } from "@/components/Elephant";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  board,
  committeeNameUr,
  committees,
  mission,
  missionUr,
  roleUr,
  strategy,
  strategyUr,
  timeline,
  vision,
  visionUr,
} from "@/content/company";
import type { Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/about", {
    en: {
      title: "Our Story, Vision & Leadership",
      description:
        "From a 1,000 tonnes-a-day state-built line in 1984 to four production lines and 5 million tonnes of clinker a year. Kohat Cement's history, vision and board of directors.",
    },
    ur: {
      title: "ہماری کہانی، وژن اور قیادت",
      description:
        "1984 میں یومیہ 1,000 ٹن کی سرکاری لائن سے چار پیداواری لائنوں اور سالانہ 50 لاکھ ٹن کلنکر تک۔ کوہاٹ سیمنٹ کی تاریخ، وژن اور بورڈ آف ڈائریکٹرز۔",
    },
  });
}

const copy: Localized<{
  eyebrow: string;
  title: [string, string];
  intro: string;
  emblem: string;
  quarryAlt: string;
  timeline: string;
  vision: string;
  mission: string;
  missionLead: string;
  strategy: string;
  board: string;
  boardText: string;
  profile: string;
}> = {
  en: {
    eyebrow: "Our story",
    title: ["Four decades", "of strength."],
    intro:
      "Kohat Cement started as one state-built line on Rawalpindi Road. Today it is one of Pakistan's leading cement makers, still run from the same hills.",
    emblem: "The Kohat Cement emblem",
    quarryAlt: "Excavators and loaders working limestone at the Kohat quarry",
    timeline: "Timeline",
    vision: "Vision",
    mission: "Mission",
    missionLead: "Our mission is to provide:",
    strategy: "Corporate strategy",
    board: "Board of Directors",
    boardText:
      "Eight directors, with a majority of non-executive directors and two independent directors. The roles of Chairman and Chief Executive are separate.",
    profile: "Profile (PDF)",
  },
  ur: {
    eyebrow: "ہماری کہانی",
    title: ["چار دہائیوں", "کی مضبوطی۔"],
    intro:
      "کوہاٹ سیمنٹ کا آغاز راولپنڈی روڈ پر ایک سرکاری پیداواری لائن سے ہوا۔ آج یہ پاکستان کی صفِ اول کی سیمنٹ کمپنیوں میں سے ایک ہے، جو آج بھی انہی پہاڑوں سے چلائی جاتی ہے۔",
    emblem: "کوہاٹ سیمنٹ کا نشان",
    quarryAlt: "کوہاٹ کی کان میں چونے کے پتھر پر کام کرتی ایکسکیویٹر اور لوڈر مشینیں",
    timeline: "سفر کی جھلکیاں",
    vision: "وژن",
    mission: "مشن",
    missionLead: "ہمارا مشن فراہم کرنا ہے:",
    strategy: "کارپوریٹ حکمتِ عملی",
    board: "بورڈ آف ڈائریکٹرز",
    boardText:
      "آٹھ ڈائریکٹرز، جن میں اکثریت نان ایگزیکٹو ڈائریکٹرز کی ہے اور دو آزاد ڈائریکٹرز ہیں۔ چیئرمین اور چیف ایگزیکٹو کے عہدے الگ الگ ہیں۔",
    profile: "پروفائل (PDF، انگریزی)",
  },
};

export default async function AboutPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const ur = locale === "ur";

  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={<>{t.title[0]}<br />{t.title[1]}</>}
        intro={t.intro}
        aside={<Elephant tagline className="hidden h-40 w-auto text-kohat md:block" title={t.emblem} />}
      />

      <section className="relative h-[42vh] min-h-72 overflow-hidden">
        <Image src="/images/quarry.webp" alt={t.quarryAlt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
        <p className="absolute inset-x-0 bottom-6 mx-auto max-w-7xl px-5 text-lg font-semibold text-white md:text-2xl">
          {ur ? (
            <span lang="ur" dir="rtl" className="font-urdu text-2xl md:text-3xl">مضبوط پہاڑوں کا مضبوط سیمنٹ</span>
          ) : (
            "Strong cement from strong mountains."
          )}
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading" className="display text-4xl font-black md:text-5xl">{t.timeline}</h2>
        <ol className="relative mt-10 border-s-4 border-ink/10 ps-8">
          {timeline.map((entry, i) => {
            const e = ur ? entry.ur : entry;
            return (
              <Reveal as="li" key={entry.year} delayMs={i * 40} className="relative pb-10 last:pb-0">
                <span
                  className={`absolute -start-[2.55rem] top-2 h-5 w-5 rounded-full ring-4 ring-concrete-light ${
                    entry.stage === "now" ? "bg-kohat" : entry.stage === "next" ? "border-2 border-dashed border-kohat bg-concrete-light" : "bg-ink"
                  }`}
                />
                <p className={`display text-4xl font-black ${entry.stage === "next" ? "text-ash" : "text-kohat"}`}>{e.year}</p>
                <h3 className="mt-1 text-xl font-bold">{e.title}</h3>
                <p className="mt-1 text-ash">{e.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </section>

      <section id="vision" className="scroll-mt-24 bg-ink text-white" aria-labelledby="vision-heading">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-sun">{t.vision}</p>
            <h2 id="vision-heading" className="display mt-3 text-4xl font-black">{ur ? visionUr : vision}</h2>
          </div>
          <div>
            <p className="eyebrow text-sun">{t.mission}</p>
            <p className="mt-3 font-semibold">{t.missionLead}</p>
            <ol className="mt-3 list-decimal space-y-2 ps-5 text-white/85">
              {(ur ? missionUr : mission).map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ol>
          </div>
          <div>
            <p className="eyebrow text-sun">{t.strategy}</p>
            <p className="mt-3 text-white/85">{ur ? strategyUr : strategy}</p>
          </div>
        </div>
      </section>

      <section id="leadership" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20" aria-labelledby="board-heading">
        <h2 id="board-heading" className="display text-4xl font-black md:text-5xl">{t.board}</h2>
        <p className="mt-4 max-w-3xl text-ash">{t.boardText}</p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {board.map((d) => (
            <li key={d.name} className="rounded-2xl border border-black/10 bg-white p-5">
              <p lang="en" dir="ltr" className="font-sans font-bold rtl:text-right">{d.name}</p>
              <p className="mt-1 text-sm text-ash">{ur ? roleUr[d.role] ?? d.role : d.role}</p>
              <a href={d.profile} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-semibold text-kohat hover:underline">
                {t.profile}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {committees.map((c) => (
            <div key={c.name} className="rounded-2xl bg-white p-6">
              <h3 className="text-lg font-bold">{ur ? committeeNameUr[c.name] ?? c.name : c.name}</h3>
              <ul className="mt-3 space-y-1 text-sm">
                {c.members.map((m) => (
                  <li key={m.name} className="flex justify-between gap-4 border-b border-black/5 py-1.5">
                    <span lang="en" dir="ltr" className="font-sans">{m.name}</span>
                    <span className="text-ash">{ur ? roleUr[m.role] ?? m.role : m.role}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
