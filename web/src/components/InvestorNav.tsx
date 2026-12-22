"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { investorNav } from "@/content/nav";
import { localePath, splitLocale, type Locale } from "@/i18n/config";

export function InvestorNav({ locale }: { locale: Locale }) {
  const [, sitePath] = splitLocale(usePathname());
  return (
    <nav aria-label={locale === "ur" ? "سرمایہ کاروں سے تعلقات" : "Investor relations"} className="border-b border-black/10 bg-white">
      <ul className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5">
        {investorNav.map((item) => {
          const active = sitePath === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={localePath(locale, item.href)}
                aria-current={active ? "page" : undefined}
                className="block border-b-[3px] border-transparent px-3 py-3 text-sm font-semibold text-ash hover:text-ink aria-[current=page]:border-kohat aria-[current=page]:text-ink"
              >
                {item.label[locale]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
