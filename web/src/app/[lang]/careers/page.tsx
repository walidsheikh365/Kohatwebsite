import type { Metadata } from "next";
import { Elephant } from "@/components/Elephant";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { company } from "@/content/company";
import type { Localized } from "@/i18n/config";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/careers", {
    en: {
      title: "Careers – Work at Kohat Cement",
      description: "Join a team of 748 people making cement in Kohat since 1984. Culture, benefits, selection process and how to apply.",
    },
    ur: {
      title: "ملازمتیں – کوہاٹ سیمنٹ میں کام کریں",
      description: "1984 سے کوہاٹ میں سیمنٹ بنانے والی 748 افراد کی ٹیم کا حصہ بنیں۔ ماحول، سہولیات، انتخاب کا طریقہ اور درخواست دینے کا طریقہ۔",
    },
  });
}

const copy: Localized<{
  eyebrow: string;
  title: [string, string];
  intro: string;
  why: string;
  values: { title: string; text: string }[];
  how: string;
  steps: string[];
  equal: string;
  openings: string;
  openingsText: string;
  subject: string;
  email: string;
  scam: string;
}> = {
  en: {
    eyebrow: "Careers",
    title: ["Build", "with us."],
    intro: "748 people make Kohat Cement work, from the quarry and the kilns to the labs, sales offices and head office.",
    why: "Why Kohat Cement",
    values: [
      { title: "Open doors", text: "Open communication, transparency and ethical behaviour are the basis of our values. Nobody in management is out of reach." },
      { title: "Hands-on leaders", text: "Our executive management is closely involved in day-to-day work, at the plant and in the office." },
      { title: "Keep learning", text: "We regularly send people to training, workshops and seminars. In FY2026 there were 2,295 training participants." },
      { title: "Looked after", text: "Provident fund, health and life insurance, paid leave, a 24/7 dispensary and ambulance, and an annual Hajj ballot." },
    ],
    how: "How we hire",
    steps: ["Apply with your CV", "Shortlisting against the role", "Tests and/or interviews", "Offer and onboarding"],
    equal: "We are an equal-opportunity employer and welcome applications from women and under-represented groups.",
    openings: "Current openings",
    openingsText:
      "There are no openings listed online right now. To be considered for future roles, send your CV with the position or department you are interested in as the subject line.",
    subject: "Job application: [position]",
    email: "Email your CV",
    scam: `Kohat Cement never asks candidates for payment at any stage of recruitment. Report suspicious job offers to ${company.email}.`,
  },
  ur: {
    eyebrow: "ملازمتیں",
    title: ["ہمارے ساتھ", "تعمیر کریں۔"],
    intro: "748 افراد کوہاٹ سیمنٹ کو چلاتے ہیں، کان اور بھٹیوں سے لے کر لیبارٹریوں، سیلز دفاتر اور ہیڈ آفس تک۔",
    why: "کوہاٹ سیمنٹ کیوں؟",
    values: [
      { title: "کھلے دروازے", text: "کھلا رابطہ، شفافیت اور اخلاقی رویہ ہماری اقدار کی بنیاد ہیں۔ انتظامیہ میں کوئی بھی پہنچ سے باہر نہیں۔" },
      { title: "عملی قیادت", text: "ہماری ایگزیکٹو انتظامیہ پلانٹ اور دفتر دونوں جگہ روزمرہ کام میں براہِ راست شامل رہتی ہے۔" },
      { title: "سیکھنے کا سلسلہ", text: "ہم باقاعدگی سے ملازمین کو تربیت، ورکشاپس اور سیمینارز میں بھیجتے ہیں۔ مالی سال 2026 میں 2,295 افراد نے تربیت میں حصہ لیا۔" },
      { title: "دیکھ بھال", text: "پراویڈنٹ فنڈ، صحت اور زندگی کا بیمہ، تنخواہ کے ساتھ چھٹیاں، چوبیس گھنٹے ڈسپنسری اور ایمبولینس، اور سالانہ حج قرعہ اندازی۔" },
    ],
    how: "بھرتی کا طریقہ",
    steps: ["اپنی سی وی کے ساتھ درخواست دیں", "عہدے کے مطابق شارٹ لسٹنگ", "ٹیسٹ اور/یا انٹرویو", "پیشکش اور شمولیت"],
    equal: "ہم مساوی مواقع فراہم کرنے والا ادارہ ہیں اور خواتین اور کم نمائندگی والے طبقات کی درخواستوں کا خیرمقدم کرتے ہیں۔",
    openings: "موجودہ آسامیاں",
    openingsText:
      "اس وقت کوئی آسامی آن لائن موجود نہیں۔ آئندہ مواقع کے لیے اپنی سی وی بھیجیں اور ای میل کے عنوان میں وہ عہدہ یا شعبہ لکھیں جس میں آپ دلچسپی رکھتے ہیں۔",
    subject: "Job application: [position]",
    email: "اپنی سی وی ای میل کریں",
    scam: `کوہاٹ سیمنٹ بھرتی کے کسی بھی مرحلے پر امیدواروں سے رقم نہیں مانگتا۔ مشکوک پیشکشوں کی اطلاع ${company.email} پر دیں۔`,
  },
};

export default async function CareersPage() {
  const locale = await getLocale();
  const t = copy[locale];
  return (
    <>
      <PageHeader
        eyebrow={t.eyebrow}
        title={<>{t.title[0]}<br />{t.title[1]}</>}
        intro={t.intro}
        aside={<Elephant tagline className="hidden h-40 w-auto text-kohat md:block" />}
      />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <h2 className="display text-4xl font-black md:text-5xl">{t.why}</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.values.map((v, i) => (
            <Reveal key={v.title} delayMs={i * 80} className="rounded-3xl bg-white p-6">
              <h3 className="text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-ash">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-ink text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <h2 className="display text-4xl font-black md:text-5xl">{t.how}</h2>
            <ol className="mt-8 space-y-4">
              {t.steps.map((s, i) => (
                <li key={s} className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-kohat font-display text-xl font-black">{i + 1}</span>
                  <span className="text-lg">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-white/70">{t.equal}</p>
          </div>
          <div className="rounded-3xl bg-white/5 p-8">
            <h2 className="text-2xl font-bold">{t.openings}</h2>
            <p className="mt-3 text-white/80">{t.openingsText}</p>
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent(t.subject)}`}
              className="mt-6 inline-block rounded-full bg-sun px-6 py-3 font-bold text-ink hover:bg-white"
            >
              {t.email}
            </a>
            <p className="mt-6 text-xs text-white/50">{t.scam}</p>
          </div>
        </div>
      </section>
    </>
  );
}
