import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { EnglishOnly, EnglishOnlyNote } from "@/components/EnglishOnly";
import { company } from "@/content/company";
import { getLocale, pageMetadata } from "@/i18n/server";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/privacy", { en: { title: "Privacy Policy" }, ur: { title: "پرائیویسی پالیسی" } });
}


export default async function PrivacyPage() {
  const locale = await getLocale();
  const ur = locale === "ur";
  return (
    <>
      <PageHeader tone="formal" eyebrow={ur ? "قانونی" : "Legal"} title={ur ? "پرائیویسی پالیسی" : "Privacy policy"} />
      <div className="mx-auto max-w-3xl space-y-5 px-5 py-12">
        <EnglishOnlyNote locale={locale} text="یہ قانونی متن صرف انگریزی میں دستیاب ہے اور انگریزی متن ہی معتبر ہے۔" />
        <EnglishOnly locale={locale} className="space-y-5 leading-relaxed text-ash">
        <p className="rounded-lg bg-sun/20 p-4 text-sm text-ink">
          Draft for review by Kohat Cement&apos;s legal advisors before launch.
        </p>
        <p>
          {company.name} (&ldquo;Kohat Cement&rdquo;, &ldquo;we&rdquo;) respects your privacy. This policy explains what
          information this website collects and how it is used.
        </p>
        <h2 className="text-xl font-bold text-ink">Information you give us</h2>
        <p>
          The sales enquiry form and careers links open your own email application. We receive only what you choose to
          send us by email, and use it to respond to your enquiry or application.
        </p>
        <h2 className="text-xl font-bold text-ink">Information collected automatically</h2>
        <p>
          Our web servers keep standard access logs (such as IP address, browser type and pages visited) for security and
          to keep the website running. This website does not use advertising or tracking cookies.
        </p>
        <h2 className="text-xl font-bold text-ink">Sharing</h2>
        <p>We do not sell personal information. We share it only where required by law or regulation.</p>
        <h2 className="text-xl font-bold text-ink">Contact</h2>
        <p>
          Questions about this policy can be sent to <a className="text-kohat underline" href={`mailto:${company.email}`}>{company.email}</a>.
        </p>
        </EnglishOnly>
      </div>
    </>
  );
}
