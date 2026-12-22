import type { ReactNode } from "react";
import type { Locale } from "@/i18n/config";

/** Wraps content kept in English (financial tables, document titles, legal text) so Urdu pages render it left-to-right. */
export function EnglishOnly({ locale, children, className }: { locale: Locale; children: ReactNode; className?: string }) {
  if (locale === "en") return className ? <div className={className}>{children}</div> : <>{children}</>;
  return (
    <div lang="en" dir="ltr" className={`font-sans ${className ?? ""}`}>
      {children}
    </div>
  );
}

/** Short Urdu note shown above content that is only available in English. */
export function EnglishOnlyNote({ locale, text = "یہ معلومات صرف انگریزی میں دستیاب ہیں۔" }: { locale: Locale; text?: string }) {
  if (locale === "en") return null;
  return <p className="rounded-lg bg-concrete px-4 py-2 text-sm text-ash">{text}</p>;
}
