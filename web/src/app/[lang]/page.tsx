import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/components/DocRow";
import { Elephant } from "@/components/Elephant";
import { EnglishOnly } from "@/components/EnglishOnly";
import { PowerDonut } from "@/components/PowerDonut";
import { RegionMap } from "@/components/RegionMap";
import { Reveal } from "@/components/Reveal";
import { heroMedia, timeline } from "@/content/company";
import { announcementGroups } from "@/content/investors";
import { communityHighlights } from "@/content/sustainability";
import { arrow, localePath, type Localized } from "@/i18n/config";
import { getLocale } from "@/i18n/server";

const copy: Localized<{
  heroAlt: string;
  heroEyebrow: string;
  heroTitle: [string, string];
  heroText: string;
  heroCta: string;
  emblemTitle: string;
  productsEyebrow: string;
  productsTitle: string;
  greyEyebrow: string;
  greyName: string;
  greyText: string;
  greyLink: string;
  whiteEyebrow: string;
  whiteName: string;
  whiteText: string;
  whiteLink: string;
  storyEyebrow: string;
  storyTitle: string;
  storyLink: string;
  communityEyebrow: string;
  communityTitle: string;
  communityText: string;
  award: string;
  awardText: string;
  communityLink: string;
  energyEyebrow: string;
  energyTitle: string;
  energyText: string;
  energyLink: string;
  whereEyebrow: string;
  whereTitle: string;
  whereText: string;
  dealer: string;
  enquiry: string;
  latest: string;
  allAnnouncements: string;
}> = {
  en: {
    heroAlt: "Aerial view of the Kohat Cement plant with the hills of Kohat behind",
    heroEyebrow: "Since 1984 · Kohat, Khyber Pakhtunkhwa",
    heroTitle: ["The", "Strength"],
    heroText:
      "Where strength meets endurance. Grey and white cement made in Kohat, building Khyber Pakhtunkhwa, Islamabad and beyond.",
    heroCta: "Explore our cement",
    emblemTitle: "Kohat Cement, The Strength",
    productsEyebrow: "Strength in every bag",
    productsTitle: "Two cements. One standard: strong.",
    greyEyebrow: "Grade 53 · Ordinary Portland Cement",
    greyName: "Kohat Cement",
    greyText:
      "High-strength grey cement for roofs, columns, foundations and everything that has to stand for decades. Meets Pakistani, American and European standards.",
    greyLink: "Grey cement",
    whiteEyebrow: "White Portland Cement",
    whiteName: "Kohat Super White",
    whiteText:
      "A perfect white canvas for terrazzo floors, marble and tile fixing, and decorative work. One of very few white cements made in Pakistan.",
    whiteLink: "Super White",
    storyEyebrow: "Strength over decades",
    storyTitle: "From one line to four. From 1984 to now.",
    storyLink: "Our full story",
    communityEyebrow: "Strength for Kohat",
    communityTitle: "PKR 410 million back into our community since 2020.",
    communityText:
      "PKR 104 million of it in FY2026 alone, through schools, a hospital emergency block, clean water, solar power for village mosques and schools, and support for families who need it.",
    award: "AWARD",
    awardText: "NFEH 18th Annual CSR Award 2026, category “CSR Round ’O Clock”",
    communityLink: "How we give back",
    energyEyebrow: "Energy-smart strength",
    energyTitle: "Over 40% of our power comes from renewable sources.",
    energyText:
      "17.66 MW of solar panels, growing to 20 MW, and a waste-heat recovery plant that turns hot kiln gases into electricity. In the first quarter of FY2027 the renewable share reached 47.7%.",
    energyLink: "How we power the plant",
    whereEyebrow: "Made in Kohat",
    whereTitle: "Building the region.",
    whereText:
      "From our plant on Rawalpindi Road, Kohat Cement goes out to homes, businesses and public projects across Khyber Pakhtunkhwa, Islamabad and Rawalpindi, the rest of Pakistan, and Afghanistan.",
    dealer: "Find a dealer",
    enquiry: "Sales enquiry",
    latest: "Latest",
    allAnnouncements: "All announcements",
  },
  ur: {
    heroAlt: "کوہاٹ سیمنٹ پلانٹ کا فضائی منظر، پیچھے کوہاٹ کے پہاڑ",
    heroEyebrow: "1984 سے · کوہاٹ، خیبر پختونخوا",
    heroTitle: ["مضبوطی", "کی پہچان"],
    heroText:
      "جہاں مضبوطی پائیداری سے ملتی ہے۔ کوہاٹ میں تیار ہونے والا گرے اور سفید سیمنٹ، جو خیبر پختونخوا، اسلام آباد اور اس سے آگے کی تعمیر کر رہا ہے۔",
    heroCta: "ہمارا سیمنٹ دیکھیں",
    emblemTitle: "کوہاٹ سیمنٹ، دی اسٹرینتھ",
    productsEyebrow: "ہر بوری میں طاقت",
    productsTitle: "دو سیمنٹ، ایک ہی معیار: مضبوط۔",
    greyEyebrow: "گریڈ 53 · آرڈینری پورٹ لینڈ سیمنٹ",
    greyName: "کوہاٹ سیمنٹ",
    greyText:
      "چھتوں، ستونوں، بنیادوں اور ہر اُس تعمیر کے لیے زیادہ مضبوطی والا گرے سیمنٹ جسے دہائیوں تک قائم رہنا ہے۔ پاکستانی، امریکی اور یورپی معیار کے مطابق۔",
    greyLink: "گرے سیمنٹ",
    whiteEyebrow: "سفید پورٹ لینڈ سیمنٹ",
    whiteName: "کوہاٹ سپر وائٹ",
    whiteText:
      "ٹیرازو فرش، ماربل اور ٹائل کی فٹنگ، اور آرائشی کام کے لیے بہترین سفید سیمنٹ۔ پاکستان میں تیار ہونے والے گنے چنے سفید سیمنٹ میں سے ایک۔",
    whiteLink: "سپر وائٹ",
    storyEyebrow: "دہائیوں کی مضبوطی",
    storyTitle: "ایک لائن سے چار تک۔ 1984 سے آج تک۔",
    storyLink: "ہماری مکمل کہانی",
    communityEyebrow: "کوہاٹ کے لیے طاقت",
    communityTitle: "2020 سے اب تک 41 کروڑ روپے اپنی کمیونٹی کے لیے۔",
    communityText:
      "صرف مالی سال 2026 میں 10 کروڑ 40 لاکھ روپے، اسکولوں، ہسپتال کے ایمرجنسی بلاک، صاف پانی، دیہات کی مساجد اور اسکولوں کے لیے شمسی توانائی، اور ضرورت مند خاندانوں کی مدد کے ذریعے۔",
    award: "ایوارڈ",
    awardText: "این ایف ای ایچ کا 18واں سالانہ سی ایس آر ایوارڈ 2026، زمرہ “CSR Round ’O Clock”",
    communityLink: "ہم کیسے لوٹاتے ہیں",
    energyEyebrow: "توانائی میں سمجھداری",
    energyTitle: "ہماری 40% سے زیادہ بجلی قابلِ تجدید ذرائع سے آتی ہے۔",
    energyText:
      "17.66 میگاواٹ کے سولر پینل، جو بڑھ کر 20 میگاواٹ ہو رہے ہیں، اور ویسٹ ہیٹ ریکوری پلانٹ جو بھٹی کی گرم گیسوں سے بجلی بناتا ہے۔ مالی سال 2027 کی پہلی سہ ماہی میں قابلِ تجدید حصہ 47.7% تک پہنچ گیا۔",
    energyLink: "ہم پلانٹ کو بجلی کیسے دیتے ہیں",
    whereEyebrow: "کوہاٹ میں تیار",
    whereTitle: "خطے کی تعمیر۔",
    whereText:
      "راولپنڈی روڈ پر واقع ہمارے پلانٹ سے کوہاٹ سیمنٹ خیبر پختونخوا، اسلام آباد اور راولپنڈی، باقی پاکستان اور افغانستان میں گھروں، کاروباروں اور سرکاری منصوبوں تک پہنچتا ہے۔",
    dealer: "ڈیلر تلاش کریں",
    enquiry: "سیلز استفسار",
    latest: "تازہ ترین",
    allAnnouncements: "تمام اعلانات",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return { alternates: { canonical: localePath(locale, "/"), languages: { "en-PK": "/", "ur-PK": "/ur" } } };
}

export default async function HomePage() {
  const locale = await getLocale();
  const t = copy[locale];
  const ur = locale === "ur";
  const href = (path: string) => localePath(locale, path);
  const go = arrow(locale);
  const latestNews = announcementGroups.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-ink text-white">
        <Image
          src={heroMedia.poster}
          alt={t.heroAlt}
          fill
          priority
          sizes="100vw"
          className="kenburns -z-10 object-cover object-[60%_50%] opacity-60"
        />
        {heroMedia.video ? (
          <video
            className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_50%] opacity-60 motion-reduce:hidden"
            src={heroMedia.video}
            poster={heroMedia.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        ) : null}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent rtl:bg-gradient-to-l" />
        <div className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="eyebrow text-sun">{t.heroEyebrow}</p>
            <h1 className={`display mt-5 font-black ${ur ? "text-5xl md:text-6xl lg:text-7xl" : "text-6xl sm:text-7xl md:text-8xl lg:text-9xl"}`}>
              {t.heroTitle[0]}
              <br />
              {t.heroTitle[1]}
              <span className="text-kohat">{ur ? "۔" : "."}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 md:text-xl">{t.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href("/products")} className="rounded-full bg-kohat px-6 py-3.5 font-bold transition hover:bg-white hover:text-kohat">
                {t.heroCta}
              </Link>
            </div>
          </div>
          <div className="hidden w-full max-w-sm justify-self-end lg:block">
            <Elephant
              tagline
              taglineColor="#fff"
              className="h-auto w-full text-kohat drop-shadow-[0_20px_30px_rgba(0,0,0,0.5)]"
              title={t.emblemTitle}
            />
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="mx-auto max-w-7xl px-5 py-24" aria-labelledby="products-heading">
        <Reveal>
          <p className="eyebrow text-kohat">{t.productsEyebrow}</p>
          <h2 id="products-heading" className="display mt-3 max-w-3xl text-4xl font-black md:text-6xl">
            {t.productsTitle}
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal className="group relative overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-10">
            <div className="absolute -end-10 -top-10 h-48 w-48 rounded-full bg-kohat/30 blur-2xl transition group-hover:bg-kohat/50" />
            <p className="eyebrow text-sun">{t.greyEyebrow}</p>
            <h3 className="display mt-4 text-4xl font-black md:text-5xl">{t.greyName}</h3>
            <p className="mt-4 max-w-md text-white/80">{t.greyText}</p>
            <ul dir="ltr" className="mt-6 flex flex-wrap gap-2 font-sans text-xs font-semibold rtl:justify-end">
              {["PS 232 Grade 53", "ASTM C150 Type I", "EN 197-1 CEM I 42.5R"].map((s) => (
                <li key={s} className="rounded-full border border-white/25 px-3 py-1">{s}</li>
              ))}
            </ul>
            <Link href={href("/products#grey")} className="mt-8 inline-block font-bold text-sun hover:underline">
              {t.greyLink} {go}
            </Link>
          </Reveal>
          <Reveal delayMs={120} className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white p-8 md:p-10">
            <p className="eyebrow text-kohat">{t.whiteEyebrow}</p>
            <h3 className="display mt-4 text-4xl font-black md:text-5xl">{t.whiteName}</h3>
            <p className="mt-4 max-w-md text-ash">{t.whiteText}</p>
            <ul dir="ltr" className="mt-6 flex flex-wrap gap-2 font-sans text-xs font-semibold text-ash rtl:justify-end">
              {["PS 1630", "ASTM C150", "EN 197-1"].map((s) => (
                <li key={s} className="rounded-full border border-black/15 px-3 py-1">{s}</li>
              ))}
            </ul>
            <Link href={href("/products#white")} className="mt-8 inline-block font-bold text-kohat hover:underline">
              {t.whiteLink} {go}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* STORY */}
      <section className="py-24" aria-labelledby="story-heading">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-kohat">{t.storyEyebrow}</p>
              <h2 id="story-heading" className="display mt-3 max-w-3xl text-4xl font-black md:text-6xl">
                {t.storyTitle}
              </h2>
            </div>
            <Link href={href("/about")} className="rounded-full border-2 border-ink px-5 py-3 font-bold hover:bg-ink hover:text-white">
              {t.storyLink} {go}
            </Link>
          </Reveal>
        </div>
        <Reveal className="mt-12">
          <ol className="flex snap-x gap-5 overflow-x-auto px-5 pb-6 scroll-px-5 lg:px-[max(1.25rem,calc((100%-80rem)/2+1.25rem))] lg:scroll-px-[max(1.25rem,calc((100%-80rem)/2+1.25rem))]">
            {timeline.slice(1).map((entry, i) => {
              const e = ur ? entry.ur : entry;
              return (
                <li key={entry.year} className="w-72 shrink-0 snap-start">
                  <div className="flex items-center gap-3">
                    <span className={`h-4 w-4 rounded-full ${i === timeline.length - 2 ? "bg-kohat ring-4 ring-kohat/25" : "bg-ink"}`} />
                    <span className="h-0.5 flex-1 bg-ink/15" />
                  </div>
                  <p className="display mt-4 text-5xl font-black text-kohat">{e.year}</p>
                  <p className="mt-2 font-bold">{e.title}</p>
                  <p className="mt-1 text-sm text-ash">{e.text}</p>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </section>

      {/* COMMUNITY */}
      <section className="bg-white py-24" aria-labelledby="community-heading">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="grid items-end gap-6 md:grid-cols-[1.5fr_1fr]">
            <div>
              <p className="eyebrow text-kohat">{t.communityEyebrow}</p>
              <h2 id="community-heading" className="display mt-3 text-4xl font-black md:text-6xl">
                {t.communityTitle}
              </h2>
            </div>
            <p className="text-lg text-ash">{t.communityText}</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {communityHighlights.map((item, i) => {
              const c = ur ? item.ur : item;
              return (
                <Reveal key={item.title} delayMs={i * 80} className="rounded-3xl bg-concrete-light p-6">
                  <p dir="auto" className={`display font-black text-kohat rtl:text-right ${ur ? "text-3xl" : "text-4xl"}`}>{c.stat}</p>
                  <h3 className="mt-3 text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm text-ash">{c.text}</p>
                </Reveal>
              );
            })}
          </div>
          <Reveal className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink px-6 py-5 text-white">
            <p>
              <span className="me-2 rounded-full bg-sun px-3 py-1 text-xs font-black text-ink">{t.award}</span>
              {t.awardText}
            </p>
            <Link href={href("/sustainability")} className="font-bold text-sun hover:underline">
              {t.communityLink} {go}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ENERGY */}
      <section className="relative isolate overflow-hidden bg-ink py-24 text-white" aria-labelledby="energy-heading">
        <Image src="/images/plant-night.webp" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-leaf">{t.energyEyebrow}</p>
            <h2 id="energy-heading" className="display mt-3 text-4xl font-black md:text-6xl">
              {t.energyTitle}
            </h2>
            <p className="mt-6 max-w-xl text-lg text-white/80">{t.energyText}</p>
            <Link href={href("/sustainability#energy")} className="mt-8 inline-block font-bold text-leaf hover:underline">
              {t.energyLink} {go}
            </Link>
          </Reveal>
          <Reveal delayMs={150}>
            <PowerDonut locale={locale} />
          </Reveal>
        </div>
      </section>

      {/* WHERE */}
      <section className="concrete py-24" aria-labelledby="where-heading">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-kohat">{t.whereEyebrow}</p>
            <h2 id="where-heading" className="display mt-3 text-4xl font-black md:text-6xl">{t.whereTitle}</h2>
            <p className="mt-6 max-w-xl text-lg text-ash">{t.whereText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={href("/contact#dealers")} className="rounded-full bg-kohat px-6 py-3.5 font-bold text-white hover:bg-ink">{t.dealer}</Link>
              <Link href={href("/contact#enquiry")} className="rounded-full border-2 border-ink px-6 py-3.5 font-bold hover:bg-ink hover:text-white">{t.enquiry}</Link>
            </div>
          </Reveal>
          <Reveal delayMs={150} className="rounded-3xl bg-white p-4 shadow-sm">
            <RegionMap locale={locale} />
          </Reveal>
        </div>
      </section>

      {/* LATEST */}
      <section className="mx-auto max-w-7xl px-5 py-24" aria-labelledby="latest-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="latest-heading" className="display text-4xl font-black">{t.latest}</h2>
          <Link href={href("/investors/announcements")} className="font-bold text-kohat hover:underline">
            {t.allAnnouncements} {go}
          </Link>
        </div>
        <EnglishOnly locale={locale}>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {latestNews.map((g) => (
              <li key={g.id}>
                <Link href={href(`/investors/announcements#${g.id}`)} className="block h-full rounded-3xl border border-black/10 bg-white p-6 hover:border-ink">
                  <p className="text-sm text-ash">{formatDate(g.date)}</p>
                  <p className="mt-2 text-lg font-bold">{g.title}</p>
                  {g.summary ? <p className="mt-2 text-sm text-ash">{g.summary}</p> : null}
                </Link>
              </li>
            ))}
          </ul>
        </EnglishOnly>
      </section>
    </>
  );
}
