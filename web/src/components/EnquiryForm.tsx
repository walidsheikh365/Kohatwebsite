"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/content/company";
import type { Locale, Localized } from "@/i18n/config";

const types = ["Purchase / dealer", "Bulk or project supply", "Becoming a dealer", "Technical question", "Other"] as const;
const products = ["Kohat Cement (grey)", "Kohat Super White", "Not sure yet"] as const;

const copy: Localized<{
  name: string;
  phone: string;
  city: string;
  type: string;
  product: string;
  quantity: string;
  message: string;
  send: string;
  hint: string;
  sent: string;
  types: Record<(typeof types)[number], string>;
  products: Record<(typeof products)[number], string>;
}> = {
  en: {
    name: "Name",
    phone: "Phone",
    city: "City",
    type: "Enquiry type",
    product: "Product",
    quantity: "Approximate quantity (bags)",
    message: "Message",
    send: "Send enquiry",
    hint: "This opens your email app with the enquiry filled in.",
    sent: `Your email app should now open with the enquiry ready to send. If it doesn't, email us at ${company.email}.`,
    types: Object.fromEntries(types.map((t) => [t, t])) as Record<(typeof types)[number], string>,
    products: Object.fromEntries(products.map((p) => [p, p])) as Record<(typeof products)[number], string>,
  },
  ur: {
    name: "نام",
    phone: "فون",
    city: "شہر",
    type: "استفسار کی قسم",
    product: "پروڈکٹ",
    quantity: "تقریباً مقدار (بوریاں)",
    message: "پیغام",
    send: "استفسار بھیجیں",
    hint: "اس سے آپ کی ای میل ایپ استفسار کی تفصیلات کے ساتھ کھل جائے گی۔",
    sent: `آپ کی ای میل ایپ اب استفسار کے ساتھ کھل جانی چاہیے۔ اگر نہ کھلے تو ہمیں ${company.email} پر ای میل کریں۔`,
    types: {
      "Purchase / dealer": "خریداری / ڈیلر",
      "Bulk or project supply": "بلک یا پروجیکٹ سپلائی",
      "Becoming a dealer": "ڈیلر بننا",
      "Technical question": "تکنیکی سوال",
      Other: "دیگر",
    },
    products: {
      "Kohat Cement (grey)": "کوہاٹ سیمنٹ (گرے)",
      "Kohat Super White": "کوہاٹ سپر وائٹ",
      "Not sure yet": "ابھی طے نہیں",
    },
  },
};

/** Composes an email in the visitor's mail app. Swap for a server action once a mail backend exists. */
export function EnquiryForm({ locale = "en" }: { locale?: Locale }) {
  const [sent, setSent] = useState(false);
  const t = copy[locale];

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    // Field names and option values stay in English so the sales team gets a consistent email.
    const body = [
      `Name: ${f.get("name")}`,
      `Phone: ${f.get("phone")}`,
      `City: ${f.get("city")}`,
      `Enquiry type: ${f.get("type")}`,
      `Product: ${f.get("product")}`,
      `Approximate quantity (bags): ${f.get("quantity") || "-"}`,
      `Website language: ${locale === "ur" ? "Urdu" : "English"}`,
      "",
      String(f.get("message") ?? ""),
    ].join("\n");
    const subject = `Website enquiry: ${f.get("type")} (${f.get("city")})`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  // suppressHydrationWarning: form-filler extensions inject data-* attributes before hydration.
  const input = "mt-1 w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3 focus:border-ink focus:outline-none";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <label className="block">
        <span className="text-sm font-semibold">{t.name}</span>
        <input suppressHydrationWarning name="name" required autoComplete="name" className={input} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">{t.phone}</span>
        <input suppressHydrationWarning name="phone" type="tel" dir="ltr" required autoComplete="tel" className={input} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">{t.city}</span>
        <input suppressHydrationWarning name="city" required autoComplete="address-level2" className={input} />
      </label>
      <label className="block">
        <span className="text-sm font-semibold">{t.type}</span>
        <select suppressHydrationWarning name="type" className={input} defaultValue={types[0]}>
          {types.map((v) => (
            <option key={v} value={v}>{t.types[v]}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-semibold">{t.product}</span>
        <select suppressHydrationWarning name="product" className={input} defaultValue={products[0]}>
          {products.map((v) => (
            <option key={v} value={v}>{t.products[v]}</option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="text-sm font-semibold">{t.quantity}</span>
        <input suppressHydrationWarning name="quantity" type="number" min={0} inputMode="numeric" className={input} />
      </label>
      <label className="block sm:col-span-2">
        <span className="text-sm font-semibold">{t.message}</span>
        <textarea suppressHydrationWarning name="message" rows={4} className={input} />
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="rounded-full bg-kohat px-7 py-3.5 font-bold text-white hover:bg-ink">
          {t.send}
        </button>
        <p className="mt-3 text-xs text-ash" aria-live="polite">
          {sent ? t.sent : t.hint}
        </p>
      </div>
    </form>
  );
}
