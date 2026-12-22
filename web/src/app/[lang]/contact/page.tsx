import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHeader } from "@/components/PageHeader";
import { RegionMap } from "@/components/RegionMap";
import { company, offices } from "@/content/company";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/contact", {
    en: {
      title: "Contact Us – Offices, Dealers & Sales Enquiries",
      description:
        "Contact Kohat Cement: registered office and factory in Kohat, head office in Lahore, sales offices in Peshawar and Rawalpindi. Send a sales enquiry or find a dealer.",
    },
    ur: {
      title: "رابطہ – دفاتر، ڈیلرز اور سیلز استفسار",
      description:
        "کوہاٹ سیمنٹ سے رابطہ: کوہاٹ میں رجسٹرڈ آفس اور فیکٹری، لاہور میں ہیڈ آفس، پشاور اور راولپنڈی میں سیلز دفاتر۔ سیلز استفسار بھیجیں یا ڈیلر تلاش کریں۔",
    },
  });
}

const tel = (p: string) => `tel:${p.replace(/\(.*\)/, "").replace(/[^\d+]/g, "")}`;

const copy: Localized<{
  eyebrow: string;
  title: [string, string];
  intro: string;
  offices: string;
  fax: string;
  enquiry: string;
  enquiryText: string;
  investor: [string, string];
  dealers: string;
  dealersText: string;
  call: string;
  soon: string;
}> = {
  en: {
    eyebrow: "Contact",
    title: ["Let's build", "something."],
    intro: "Talk to our sales offices, send an enquiry, or find out where to buy Kohat Cement.",
    offices: "Our offices",
    fax: "Fax",
    enquiry: "Sales enquiry",
    enquiryText:
      "Buying for a home, a project or a shop? Tell us what you need and where, and our sales team will connect you with the right dealer or arrange supply.",
    investor: ["Investor or shareholder question? See", "investor contacts"],
    dealers: "Find a dealer",
    dealersText:
      "Kohat Cement is sold through a network of dealers across Khyber Pakhtunkhwa, Islamabad and Rawalpindi, the rest of Pakistan, and Afghanistan. Call your nearest sales office and we'll point you to a dealer near you.",
    call: "Call",
    soon: `A searchable dealer map is coming soon. General enquiries: ${company.email}`,
  },
  ur: {
    eyebrow: "رابطہ",
    title: ["آئیے مل کر", "کچھ تعمیر کریں۔"],
    intro: "ہمارے سیلز دفاتر سے بات کریں، استفسار بھیجیں، یا معلوم کریں کہ کوہاٹ سیمنٹ کہاں سے خریدیں۔",
    offices: "ہمارے دفاتر",
    fax: "فیکس",
    enquiry: "سیلز استفسار",
    enquiryText:
      "گھر، کسی منصوبے یا دکان کے لیے خرید رہے ہیں؟ ہمیں بتائیں کہ آپ کو کیا اور کہاں چاہیے، ہماری سیلز ٹیم آپ کو مناسب ڈیلر سے ملائے گی یا سپلائی کا انتظام کرے گی۔",
    investor: ["سرمایہ کار یا حصص یافتگان کا سوال؟ دیکھیں", "سرمایہ کاروں کے لیے رابطے"],
    dealers: "ڈیلر تلاش کریں",
    dealersText:
      "کوہاٹ سیمنٹ خیبر پختونخوا، اسلام آباد اور راولپنڈی، باقی پاکستان اور افغانستان میں ڈیلرز کے نیٹ ورک کے ذریعے فروخت ہوتا ہے۔ اپنے قریبی سیلز آفس کو کال کریں، ہم آپ کو قریبی ڈیلر بتا دیں گے۔",
    call: "کال کریں:",
    soon: `ڈیلرز کا قابلِ تلاش نقشہ جلد آ رہا ہے۔ عمومی استفسارات: ${company.email}`,
  },
};

export default async function ContactPage() {
  const locale = await getLocale();
  const t = copy[locale];
  const ur = locale === "ur";
  const office = (o: (typeof offices)[number]) => (ur ? { ...o, ...o.ur } : o);

  return (
    <>
      <PageHeader eyebrow={t.eyebrow} title={<>{t.title[0]}<br />{t.title[1]}</>} intro={t.intro} />

      <section className="mx-auto max-w-7xl px-5 py-16" aria-labelledby="offices-heading">
        <h2 id="offices-heading" className="display text-4xl font-black">{t.offices}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((raw) => {
            const o = office(raw);
            return (
              <li key={`${raw.name}-${raw.city}`} className="rounded-3xl bg-white p-6">
                <p className="eyebrow text-kohat">{o.name}</p>
                <h3 className="display mt-2 text-3xl font-black">{o.city}</h3>
                <address className="mt-3 not-italic text-ash">
                  {o.lines.map((l) => (
                    <span key={l} className="block">{l}</span>
                  ))}
                </address>
                <p className="mt-3 text-sm">
                  {o.phones.map((p) => (
                    <a key={p} href={tel(p)} dir="ltr" className="block font-sans font-semibold hover:text-kohat rtl:text-right">{p}</a>
                  ))}
                  <span className="block text-ash">
                    {t.fax}: <span dir="ltr" className="font-sans">{o.fax}</span>
                  </span>
                  {"email" in o && o.email ? (
                    <a href={`mailto:${o.email}`} className="block font-sans font-semibold text-kohat hover:underline">{o.email}</a>
                  ) : null}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="enquiry" className="concrete scroll-mt-24" aria-labelledby="enquiry-heading">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 id="enquiry-heading" className="display text-4xl font-black md:text-5xl">{t.enquiry}</h2>
            <p className="mt-4 text-lg text-ash">{t.enquiryText}</p>
            <p className="mt-6 text-ash">
              {t.investor[0]}{" "}
              <Link className="font-semibold text-kohat underline" href={localePath(locale, "/investors/shareholder-information#complaints")}>
                {t.investor[1]}
              </Link>
              {ur ? "۔" : "."}
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 md:p-8">
            <EnquiryForm locale={locale} />
          </div>
        </div>
      </section>

      <section id="dealers" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16" aria-labelledby="dealers-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="dealers-heading" className="display text-4xl font-black md:text-5xl">{t.dealers}</h2>
            <p className="mt-4 text-lg text-ash">{t.dealersText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {offices.slice(2).concat(offices[0]).map((raw) => (
                <a key={raw.city} href={tel(raw.phones[0])} className="rounded-full border-2 border-ink px-5 py-2.5 font-bold hover:bg-ink hover:text-white">
                  {t.call} {office(raw).city}
                </a>
              ))}
            </div>
            <p className="mt-6 text-sm text-ash">{t.soon}</p>
          </div>
          <div className="rounded-3xl bg-white p-4">
            <RegionMap locale={locale} />
          </div>
        </div>
      </section>
    </>
  );
}
