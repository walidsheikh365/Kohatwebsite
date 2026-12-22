import type { Metadata, Viewport } from "next";
import { Archivo, Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { company } from "@/content/company";
import { dir, locales, type Localized } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import "../globals.css";

const archivo = Archivo({ variable: "--font-archivo", subsets: ["latin"], axes: ["wdth"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const nastaliq = Noto_Nastaliq_Urdu({ variable: "--font-nastaliq", subsets: ["arabic"], display: "swap" });

const site: Localized<{ title: string; template: string; description: string; ogLocale: string; skip: string }> = {
  en: {
    title: "Kohat Cement – The Strength | Grey & White Cement Since 1984",
    template: "%s | Kohat Cement",
    description:
      "Kohat Cement Company Limited (PSX: KOHC) makes Grade 53 Ordinary Portland grey cement and Kohat Super White cement in Kohat, Khyber Pakhtunkhwa. Products, investor relations, financial reports and sustainability.",
    ogLocale: "en_PK",
    skip: "Skip to content",
  },
  ur: {
    title: "کوہاٹ سیمنٹ – دی اسٹرینتھ | 1984 سے گرے اور سفید سیمنٹ",
    template: "%s | کوہاٹ سیمنٹ",
    description:
      "کوہاٹ سیمنٹ کمپنی لمیٹڈ (PSX: KOHC) کوہاٹ، خیبر پختونخوا میں گریڈ 53 آرڈینری پورٹ لینڈ گرے سیمنٹ اور کوہاٹ سپر وائٹ سیمنٹ تیار کرتی ہے۔ مصنوعات، سرمایہ کاروں سے تعلقات، مالیاتی رپورٹس اور پائیداری۔",
    ogLocale: "ur_PK",
    skip: "مواد پر جائیں",
  },
};

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const s = site[locale];
  return {
    metadataBase: new URL(company.siteUrl),
    title: { default: s.title, template: s.template },
    description: s.description,
    openGraph: {
      type: "website",
      siteName: locale === "ur" ? "کوہاٹ سیمنٹ" : "Kohat Cement",
      locale: s.ogLocale,
      images: [{ url: "/images/plant-aerial.webp", width: 1800, height: 545, alt: "Aerial view of the Kohat Cement plant" }],
    },
    alternates: { languages: { "en-PK": "/", "ur-PK": "/ur" } },
  };
}

export const viewport: Viewport = {
  themeColor: "#c8102e",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html lang={locale} dir={dir(locale)} className={`${archivo.variable} ${inter.variable} ${nastaliq.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Header locale={locale} skipLabel={site[locale].skip} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
