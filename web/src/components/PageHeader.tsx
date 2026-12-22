import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  /** "formal" is used for investor pages: plain, no decoration. */
  tone?: "playful" | "formal";
  aside?: ReactNode;
}

export function PageHeader({ eyebrow, title, intro, tone = "playful", aside }: PageHeaderProps) {
  if (tone === "formal") {
    return (
      <div className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12">
          <p className="eyebrow text-kohat">{eyebrow}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">{title}</h1>
          {intro ? <div className="page-intro mt-4 max-w-3xl text-lg text-ash">{intro}</div> : null}
        </div>
      </div>
    );
  }
  return (
    <div className="concrete border-b border-black/10">
      <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 py-16 md:grid-cols-[1fr_auto] md:py-24">
        <div>
          <p className="eyebrow text-kohat">{eyebrow}</p>
          <h1 className="display mt-4 text-5xl font-black md:text-7xl">{title}</h1>
          {intro ? <div className="page-intro mt-6 max-w-2xl text-lg text-ash md:text-xl">{intro}</div> : null}
        </div>
        {aside}
      </div>
    </div>
  );
}
