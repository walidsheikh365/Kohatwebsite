"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { company } from "@/content/company";
import { mainNav } from "@/content/nav";
import { localePath, splitLocale, type Locale, type Localized } from "@/i18n/config";
import { Elephant } from "./Elephant";

const copy: Localized<{
  livePrice: string;
  annualReport: string;
  findDealer: string;
  home: string;
  brand: string;
  tagline: string;
  menu: string;
  close: string;
  mainNav: string;
}> = {
  en: {
    livePrice: "live price ↗",
    annualReport: "Annual report",
    findDealer: "Find a dealer",
    home: "Kohat Cement home",
    brand: "KOHAT CEMENT",
    tagline: "The Strength",
    menu: "Menu",
    close: "Close",
    mainNav: "Main",
  },
  ur: {
    livePrice: "تازہ قیمت ↗",
    annualReport: "سالانہ رپورٹ",
    findDealer: "ڈیلر تلاش کریں",
    home: "کوہاٹ سیمنٹ ہوم پیج",
    brand: "کوہاٹ سیمنٹ",
    tagline: "دی اسٹرینتھ",
    menu: "مینو",
    close: "بند کریں",
    mainNav: "مرکزی",
  },
};

export function Header({ locale, skipLabel }: { locale: Locale; skipLabel: string }) {
  const [, sitePath] = splitLocale(usePathname());
  const [open, setOpen] = useState(false);
  const t = copy[locale];
  const href = (path: string) => localePath(locale, path);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (path: string) => sitePath === path || (path !== "/" && sitePath.startsWith(`${path}/`));

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2">
        {skipLabel}
      </a>
      {/* Pinned left-to-right so the language switch stays top-right in both languages. */}
      <div dir="ltr" className="bg-ink text-xs text-white/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2">
          <a href={company.psxUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">
            PSX: <strong className="text-white">{company.symbol}</strong> · <span dir={locale === "ur" ? "rtl" : undefined}>{t.livePrice}</span>
          </a>
          <div className="flex items-center gap-5">
            <Link href={href("/investors/financial-reports")} dir={locale === "ur" ? "rtl" : undefined} className="hidden hover:text-white sm:inline">{t.annualReport}</Link>
            <Link href={href("/contact#dealers")} dir={locale === "ur" ? "rtl" : undefined} className="hidden hover:text-white sm:inline">{t.findDealer}</Link>
            {locale === "ur" ? (
              <Link href={localePath("en", sitePath)} lang="en" dir="ltr" className="font-sans text-sm font-semibold text-white hover:text-sun">
                English
              </Link>
            ) : (
              <Link href={localePath("ur", sitePath)} lang="ur" className="font-urdu text-sm text-white hover:text-sun">
                اردو
              </Link>
            )}
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5">
          <Link href={href("/")} className="group flex items-center gap-3" aria-label={t.home}>
            <Elephant className="h-11 w-auto text-kohat transition-transform group-hover:-rotate-6" />
            <span className="leading-none">
              <span className="display block text-lg font-black tracking-tight">{t.brand}</span>
              <span className="eyebrow mt-1 block text-[10px] text-ash">{t.tagline}</span>
            </span>
          </Link>

          <nav aria-label={t.mainNav} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={href(item.href)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="rounded-full px-4 py-2 text-sm font-semibold transition-colors hover:bg-concrete aria-[current=page]:bg-ink aria-[current=page]:text-white"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            className="rounded-full border-2 border-ink px-4 py-1.5 text-sm font-bold lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? t.close : t.menu}
          </button>
        </div>

        {open ? (
          <nav id="mobile-menu" aria-label={t.mainNav} className="border-t border-black/10 bg-white lg:hidden">
            <ul className="mx-auto max-w-7xl px-5 py-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={href(item.href)}
                    onClick={() => setOpen(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className="display block border-b border-black/5 py-3 text-2xl font-black aria-[current=page]:text-kohat"
                  >
                    {item.label[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </header>
    </>
  );
}
