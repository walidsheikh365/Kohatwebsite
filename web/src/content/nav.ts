import type { Localized } from "@/i18n/config";

type NavItem = { href: string; label: Localized<string> };

export const mainNav: NavItem[] = [
  { href: "/", label: { en: "Home", ur: "ہوم" } },
  { href: "/products", label: { en: "Products", ur: "مصنوعات" } },
  { href: "/about", label: { en: "Our Story", ur: "ہماری کہانی" } },
  { href: "/sustainability", label: { en: "Sustainability", ur: "پائیداری" } },
  { href: "/investors", label: { en: "Investors", ur: "سرمایہ کار" } },
  { href: "/careers", label: { en: "Careers", ur: "ملازمتیں" } },
  { href: "/contact", label: { en: "Contact", ur: "رابطہ" } },
];

export const investorNav: NavItem[] = [
  { href: "/investors", label: { en: "Overview", ur: "جائزہ" } },
  { href: "/investors/financial-reports", label: { en: "Financial reports", ur: "مالیاتی رپورٹس" } },
  { href: "/investors/announcements", label: { en: "Announcements & meetings", ur: "اعلانات اور اجلاس" } },
  { href: "/investors/shareholder-information", label: { en: "Shareholder information", ur: "حصص یافتگان کی معلومات" } },
  { href: "/investors/governance", label: { en: "Governance", ur: "کارپوریٹ گورننس" } },
];
