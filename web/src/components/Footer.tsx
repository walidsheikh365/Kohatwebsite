import Link from "next/link";
import { company, offices } from "@/content/company";
import { investorNav } from "@/content/nav";
import { localePath, type Localized } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import { Elephant } from "./Elephant";

const copy: Localized<{
  brand: string;
  about: string;
  company: string;
  links: [string, string][];
  investors: string;
  complaints: string;
  useful: string;
  psx: string;
  sdms: string;
  jamapunji: string;
  secp: [string, string, string];
  privacy: string;
  disclaimer: string;
  sitemap: string;
  updated: string;
}> = {
  en: {
    brand: "KOHAT CEMENT",
    about: "Making cement in Kohat, Khyber Pakhtunkhwa, since 1984.",
    company: "Company",
    links: [
      ["/about", "Our story"],
      ["/products", "Products"],
      ["/products#calculator", "Cement calculator"],
      ["/sustainability", "Sustainability"],
      ["/careers", "Careers"],
      ["/contact", "Contact"],
    ],
    investors: "Investors",
    complaints: "Investor complaints",
    useful: "Useful links",
    psx: "Pakistan Stock Exchange",
    sdms: "SECP Service Desk (SDMS)",
    jamapunji: "Jamapunji investor education",
    secp: [
      "If your complaint has not been properly redressed by us, you may lodge it with the Securities and Exchange Commission of Pakistan (SECP) through the",
      "SECP Service Desk Management System",
      ". SECP will only consider complaints that were first raised with the company and not resolved, and that fall within its regulatory remit.",
    ],
    privacy: "Privacy",
    disclaimer: "Disclaimer",
    sitemap: "Sitemap",
    updated: `Last updated: ${company.lastUpdated}`,
  },
  ur: {
    brand: "کوہاٹ سیمنٹ",
    about: "1984 سے کوہاٹ، خیبر پختونخوا میں سیمنٹ کی تیاری۔",
    company: "کمپنی",
    links: [
      ["/about", "ہماری کہانی"],
      ["/products", "مصنوعات"],
      ["/products#calculator", "سیمنٹ کیلکولیٹر"],
      ["/sustainability", "پائیداری"],
      ["/careers", "ملازمتیں"],
      ["/contact", "رابطہ"],
    ],
    investors: "سرمایہ کار",
    complaints: "سرمایہ کاروں کی شکایات",
    useful: "مفید روابط",
    psx: "پاکستان اسٹاک ایکسچینج",
    sdms: "ایس ای سی پی سروس ڈیسک (SDMS)",
    jamapunji: "جمع پونجی: سرمایہ کاروں کی تعلیم",
    secp: [
      "اگر ہماری جانب سے آپ کی شکایت کا مناسب ازالہ نہیں ہوا تو آپ سیکیورٹیز اینڈ ایکسچینج کمیشن آف پاکستان (SECP) کے",
      "سروس ڈیسک مینجمنٹ سسٹم",
      " کے ذریعے شکایت درج کرا سکتے ہیں۔ SECP صرف اُن شکایات پر غور کرے گا جو پہلے کمپنی سے کی گئی ہوں اور حل نہ ہوئی ہوں، اور جو اس کے دائرہ اختیار میں آتی ہوں۔",
    ],
    privacy: "پرائیویسی",
    disclaimer: "ڈس کلیمر",
    sitemap: "سائٹ میپ",
    updated: "آخری تازہ کاری: 17 دسمبر 2026",
  },
};

export async function Footer() {
  const locale = await getLocale();
  const t = copy[locale];
  const href = (path: string) => localePath(locale, path);
  const [registered, head] = offices;
  const office = (o: (typeof offices)[number]) => (locale === "ur" ? o.ur : o);
  return (
    <footer className="mt-auto bg-ink text-white/75">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3 text-white">
              <Elephant className="h-12 w-auto text-kohat" />
              <span className="display text-xl font-black">{t.brand}</span>
            </div>
            <p className="mt-4 text-sm">
              {locale === "ur" ? `${company.nameUr}۔` : `${company.name}.`} {t.about}
            </p>
            <p className="mt-3 text-sm">
              <span className="text-white">{office(registered).name}:</span> {office(registered).lines.join(locale === "ur" ? "، " : ", ")}
              <br />
              <span className="text-white">{office(head).name}:</span> {office(head).lines.join(locale === "ur" ? "، " : ", ")}
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-white">{t.company}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {t.links.map(([path, label]) => (
                <li key={path}>
                  <Link className="hover:text-white" href={href(path)}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-white">{t.investors}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {investorNav.map((item) => (
                <li key={item.href}><Link className="hover:text-white" href={href(item.href)}>{item.label[locale]}</Link></li>
              ))}
              <li><Link className="hover:text-white" href={href("/investors/shareholder-information#complaints")}>{t.complaints}</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-white">{t.useful}</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li><a className="hover:text-white" href={company.psxUrl} target="_blank" rel="noopener noreferrer">{t.psx}: {company.symbol} ↗</a></li>
              <li><a className="hover:text-white" href="https://sdms.secp.gov.pk" target="_blank" rel="noopener noreferrer">{t.sdms} ↗</a></li>
              <li><a className="hover:text-white" href="https://www.jamapunji.pk" target="_blank" rel="noopener noreferrer">{t.jamapunji} ↗</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/15 pt-6 text-xs leading-relaxed text-white/60">
          <p>
            {t.secp[0]}{" "}
            <a className="underline hover:text-white" href="https://sdms.secp.gov.pk" target="_blank" rel="noopener noreferrer">
              {t.secp[1]}
            </a>
            {t.secp[2]}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p>
              © 2026 {locale === "ur" ? company.nameUr : company.name} · PSX: {company.symbol}
            </p>
            <p className="flex flex-wrap gap-4">
              <Link className="hover:text-white" href={href("/privacy")}>{t.privacy}</Link>
              <Link className="hover:text-white" href={href("/disclaimer")}>{t.disclaimer}</Link>
              <Link className="hover:text-white" href="/sitemap.xml">{t.sitemap}</Link>
              <span>{t.updated}</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
