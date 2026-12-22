import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Calculator } from "@/components/Calculator";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/products", {
    en: {
      title: "Products – Grade 53 Grey Cement & Kohat Super White",
      description:
        "Kohat Cement Grade 53 Ordinary Portland grey cement, precast and composite cements, and Kohat Super White cement. Standards, packaging, quality labs and a cement bag calculator.",
    },
    ur: {
      title: "مصنوعات – گریڈ 53 گرے سیمنٹ اور کوہاٹ سپر وائٹ",
      description:
        "کوہاٹ سیمنٹ گریڈ 53 آرڈینری پورٹ لینڈ گرے سیمنٹ، پری کاسٹ اور کمپوزٹ سیمنٹ، اور کوہاٹ سپر وائٹ سیمنٹ۔ معیارات، پیکنگ، کوالٹی لیبز اور سیمنٹ کی بوریوں کا کیلکولیٹر۔",
    },
  });
}

const BROCHURES = "https://www.kohatcement.com/pdf_files/product_pdf";

const copy: Localized<{
  eyebrow: string;
  title: [string, string];
  intro: string;
  grey: {
    eyebrow: string;
    name: string;
    text: string;
    range: string;
    rangeItems: string[];
    packaging: string;
    packagingText: string;
    brochure: string;
    alt: string;
  };
  white: { eyebrow: string; name: string; text: string; packagingText: string; brochure: string; alt: string };
  complies: string;
  quality: { eyebrow: string; title: string; text: string; labs: string[] };
  calc: { eyebrow: string; title: string; help: string; ask: string };
}> = {
  en: {
    eyebrow: "Products",
    title: ["Strength in", "every bag."],
    intro:
      "Grey cement for structures that have to last, and white cement for work that has to look perfect. Both made at our plant in Kohat.",
    grey: {
      eyebrow: "Ordinary Portland Cement",
      name: "Kohat Cement",
      text: "Our premium grey cement. High early strength and long-term durability for roofs, columns, foundations and precast work, sold through dealers across Pakistan and in Afghanistan.",
      range: "Range",
      rangeItems: ["OPC grey cement", "OPC precast cement", "OPC composite cement"],
      packaging: "Packaging",
      packagingText: "50 kg paper and polypropylene bags. Bulk supply available.",
      brochure: "Grey cement brochure (PDF)",
      alt: "Kohat Cement grey cement in its 50 kg paper and polypropylene bags",
    },
    white: {
      eyebrow: "White Portland Cement",
      name: "Kohat Super White",
      text: "A perfect white canvas for architectural and decorative work: terrazzo floors, fixing tiles and marble, ornamental concrete and finishes. Made on our dedicated white cement line since 2005 and sold across Pakistan and in Afghanistan.",
      packagingText: "40 kg and 50 kg paper and polypropylene bags.",
      brochure: "Super White brochure (PDF)",
      alt: "Kohat Super White cement in its paper and polypropylene bags",
    },
    complies: "Complies with",
    quality: {
      eyebrow: "Quality",
      title: "Seven labs keep every batch honest.",
      text: "We are ISO 9001:2015 certified. X-ray analysers, spectrometers and distributed control systems check raw materials, the process and the finished cement. Our concrete lab also prepares concrete mix designs and tests aggregates, sand, slump, setting time and density.",
      labs: ["Central control lab", "Chemical lab", "Physical lab", "Coal lab", "Concrete lab", "XRF lab", "Sample production lab"],
    },
    calc: { eyebrow: "Cement calculator", title: "How many bags do I need?", help: "Need technical help with a product?", ask: "Ask our team" },
  },
  ur: {
    eyebrow: "مصنوعات",
    title: ["ہر بوری میں", "طاقت۔"],
    intro: "پائیدار تعمیرات کے لیے گرے سیمنٹ، اور بے داغ خوبصورتی کے لیے سفید سیمنٹ۔ دونوں کوہاٹ میں ہمارے پلانٹ پر تیار ہوتے ہیں۔",
    grey: {
      eyebrow: "آرڈینری پورٹ لینڈ سیمنٹ",
      name: "کوہاٹ سیمنٹ",
      text: "ہمارا اعلیٰ معیار کا گرے سیمنٹ۔ جلد مضبوطی اور طویل مدتی پائیداری، چھتوں، ستونوں، بنیادوں اور پری کاسٹ کام کے لیے۔ پورے پاکستان اور افغانستان میں ڈیلرز کے ذریعے دستیاب۔",
      range: "اقسام",
      rangeItems: ["او پی سی گرے سیمنٹ", "او پی سی پری کاسٹ سیمنٹ", "او پی سی کمپوزٹ سیمنٹ"],
      packaging: "پیکنگ",
      packagingText: "50 کلو کی کاغذی اور پولی پروپیلین بوریاں۔ بلک سپلائی بھی دستیاب ہے۔",
      brochure: "گرے سیمنٹ بروشر (PDF، انگریزی)",
      alt: "کوہاٹ سیمنٹ کا گرے سیمنٹ، 50 کلو کی کاغذی اور پولی پروپیلین بوریوں میں",
    },
    white: {
      eyebrow: "سفید پورٹ لینڈ سیمنٹ",
      name: "کوہاٹ سپر وائٹ",
      text: "تعمیراتی اور آرائشی کام کے لیے بہترین سفید سیمنٹ: ٹیرازو فرش، ٹائل اور ماربل کی فٹنگ، آرائشی کنکریٹ اور فنشنگ۔ 2005 سے ہماری مخصوص سفید سیمنٹ لائن پر تیار ہوتا ہے اور پورے پاکستان اور افغانستان میں فروخت ہوتا ہے۔",
      packagingText: "40 کلو اور 50 کلو کی کاغذی اور پولی پروپیلین بوریاں۔",
      brochure: "سپر وائٹ بروشر (PDF، انگریزی)",
      alt: "کوہاٹ سپر وائٹ سیمنٹ، کاغذی اور پولی پروپیلین بوریوں میں",
    },
    complies: "معیار",
    quality: {
      eyebrow: "معیار",
      title: "سات لیبارٹریاں ہر کھیپ کی جانچ کرتی ہیں۔",
      text: "ہم ISO 9001:2015 سرٹیفائیڈ ہیں۔ ایکسرے اینالائزر، اسپیکٹرومیٹر اور ڈسٹری بیوٹڈ کنٹرول سسٹم خام مال، پیداواری عمل اور تیار سیمنٹ کی جانچ کرتے ہیں۔ ہماری کنکریٹ لیب کنکریٹ مکس ڈیزائن بھی تیار کرتی ہے اور بجری، ریت، سلمپ، سیٹنگ ٹائم اور کثافت کے ٹیسٹ کرتی ہے۔",
      labs: ["سینٹرل کنٹرول لیب", "کیمیکل لیب", "فزیکل لیب", "کوئلہ لیب", "کنکریٹ لیب", "ایکس آر ایف لیب", "سیمپل پروڈکشن لیب"],
    },
    calc: { eyebrow: "سیمنٹ کیلکولیٹر", title: "مجھے کتنی بوریاں چاہئیں؟", help: "کسی پروڈکٹ کے بارے میں تکنیکی مدد چاہیے؟", ask: "ہماری ٹیم سے پوچھیں" },
  },
};

export default async function ProductsPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const href = (path: string) => localePath(locale, path);
  const standards = (items: string[]) => (
    <dd lang="en" dir="ltr" className="mt-2 space-y-1 font-sans text-sm rtl:text-right">
      {items.map((s) => (
        <p key={s}>{s}</p>
      ))}
    </dd>
  );

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={<>{t.title[0]}<br />{t.title[1]}</>} intro={t.intro} />

      <section id="grey" className="scroll-mt-24 bg-ink text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Reveal>
            <p className="eyebrow text-sun">{t.grey.eyebrow}</p>
            <h2 className="display mt-3 text-5xl font-black md:text-6xl">{t.grey.name}</h2>
            <p className="mt-5 text-lg text-white/80">{t.grey.text}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/5 p-5">
                <dt className="eyebrow text-white/60">{t.complies}</dt>
                {standards(["Pakistan Standard PS 232-2008 (R) Grade 53", "ASTM C150 Type I & III", "EN 197-1 CEM I 42.5R"])}
              </div>
              <div className="rounded-2xl bg-white/5 p-5">
                <dt className="eyebrow text-white/60">{t.grey.range}</dt>
                <dd className="mt-2 space-y-1 text-sm">
                  {t.grey.rangeItems.map((r) => (
                    <p key={r}>{r}</p>
                  ))}
                </dd>
              </div>
              <div className="rounded-2xl bg-white/5 p-5 sm:col-span-2">
                <dt className="eyebrow text-white/60">{t.grey.packaging}</dt>
                <dd className="mt-2 text-sm">{t.grey.packagingText}</dd>
              </div>
            </dl>
            <a
              href={`${BROCHURES}/Grey-cement-brochure.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-kohat px-6 py-3 font-bold hover:bg-white hover:text-kohat"
            >
              {t.grey.brochure}
            </a>
          </Reveal>
          <Reveal delayMs={120} className="grid aspect-[4/3] place-items-center rounded-3xl bg-white p-8">
            <Image src="/images/packs-grey.webp" alt={t.grey.alt} width={360} height={284} loading="eager" className="h-auto w-full max-w-[420px]" />
          </Reveal>
        </div>
      </section>

      <section id="white" className="scroll-mt-24 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <Reveal className="order-2 grid aspect-[4/3] place-items-center rounded-3xl border border-black/10 bg-white p-8 lg:order-1">
            <Image src="/images/packs-white.webp" alt={t.white.alt} width={360} height={284} className="h-auto w-full max-w-[420px]" />
          </Reveal>
          <Reveal delayMs={120} className="order-1 lg:order-2">
            <p className="eyebrow text-kohat">{t.white.eyebrow}</p>
            <h2 className="display mt-3 text-5xl font-black md:text-6xl">{t.white.name}</h2>
            <p className="mt-5 text-lg text-ash">{t.white.text}</p>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-concrete-light p-5">
                <dt className="eyebrow text-ash">{t.complies}</dt>
                {standards(["Pakistan Standard PS 1630", "ASTM C150", "EN 197-1"])}
              </div>
              <div className="rounded-2xl bg-concrete-light p-5">
                <dt className="eyebrow text-ash">{t.grey.packaging}</dt>
                <dd className="mt-2 text-sm">{t.white.packagingText}</dd>
              </div>
            </dl>
            <a
              href={`${BROCHURES}/white_cement_brochure.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-ink px-6 py-3 font-bold text-white hover:bg-kohat"
            >
              {t.white.brochure}
            </a>
          </Reveal>
        </div>
      </section>

      <section id="quality" className="concrete scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="eyebrow text-kohat">{t.quality.eyebrow}</p>
              <h2 className="display mt-3 text-4xl font-black md:text-5xl">{t.quality.title}</h2>
              <p className="mt-5 text-lg text-ash">{t.quality.text}</p>
            </div>
            <ul className="grid content-start gap-3 sm:grid-cols-2">
              {t.quality.labs.map((l, i) => (
                <li key={l} className="flex items-center gap-3 rounded-2xl bg-white p-4 font-semibold">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-kohat font-display text-white">{i + 1}</span>
                  {l}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24 py-20">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <p className="eyebrow text-kohat">{t.calc.eyebrow}</p>
            <h2 className="display mt-3 text-4xl font-black md:text-5xl">{t.calc.title}</h2>
          </Reveal>
          <Reveal className="mt-10">
            <Calculator locale={locale} />
          </Reveal>
          <p className="mt-8 text-ash">
            {t.calc.help}{" "}
            <Link className="font-bold text-kohat hover:underline" href={href("/contact#enquiry")}>
              {t.calc.ask}
            </Link>
            {locale === "ur" ? "۔" : "."}
          </p>
        </div>
      </section>
    </>
  );
}
