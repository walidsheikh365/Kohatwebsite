import type { ReactNode } from "react";
import { InvestorNav } from "@/components/InvestorNav";
import { getLocale } from "@/i18n/server";

export default async function InvestorsLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale();
  return (
    <div className="bg-concrete-light">
      <InvestorNav locale={locale} />
      {children}
    </div>
  );
}
