import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EnglishOnly, EnglishOnlyNote } from "@/components/EnglishOnly";
import { company } from "@/content/company";
import { heroScenes } from "@/content/hero";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/disclaimer", { en: { title: "Disclaimer" }, ur: { title: "ڈس کلیمر" } });
}


export default async function DisclaimerPage() {
  const locale = await getLocale();
  const ur = locale === "ur";
  return (
    <>
      <PageHeader tone="formal" eyebrow={ur ? "قانونی" : "Legal"} title={ur ? "ڈس کلیمر" : "Disclaimer"} />
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-12">
        <EnglishOnlyNote locale={locale} text="یہ قانونی متن صرف انگریزی میں دستیاب ہے اور انگریزی متن ہی معتبر ہے۔" />
        <EnglishOnly locale={locale} className="space-y-5 leading-relaxed text-ash">
        <p className="rounded-lg bg-sun/20 p-4 text-sm text-ink">
          Draft for review by Kohat Cement&apos;s legal advisors before launch.
        </p>
        <p>
          The information on this website is provided by {company.name} for general information only. While we take care
          to keep it accurate and up to date, we make no representation or warranty as to its completeness or accuracy.
        </p>
        <p>
          Nothing on this website is an offer or solicitation to buy or sell any securities. Investors should rely on the
          company&apos;s audited financial statements and its official disclosures to the Pakistan Stock Exchange.
        </p>
        <p>
          The cement calculator gives rough estimates only. Quantities depend on mix design, workmanship and site
          conditions and must be confirmed by a qualified engineer or contractor.
        </p>
        <p>Links to external websites are provided for convenience; we are not responsible for their content.</p>
        <section id="footage-credits" className="scroll-mt-32 space-y-3">
          <h2 className="text-xl font-bold text-ink">Footage credits</h2>
          <p>
            The clips below appear in the homepage film. They were cropped, shortened and colour-adjusted.
          </p>
          <ul className="list-disc space-y-1 ps-5">
            {heroScenes.map(({ id, name, credit }) =>
              credit ? (
                <li key={id}>
                  <a href={credit.sourceUrl} className="underline hover:text-kohat">{name.en}</a> by {credit.author},{" "}
                  <a href={credit.licenceUrl} rel="license" className="underline hover:text-kohat">{credit.site} licence</a>
                </li>
              ) : null,
            )}
          </ul>
        </section>
        </EnglishOnly>
      </div>
    </>
  );
}
