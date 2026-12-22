import type { DocumentLink } from "@/content/types";

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function DocRow({ doc }: { doc: DocumentLink }) {
  const kind = doc.kind ?? "pdf";
  return (
    <li className="flex items-center justify-between gap-4 border-b border-black/10 py-3 last:border-0">
      <div>
        <a href={doc.url} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-kohat hover:underline">
          {doc.title}
        </a>
        {doc.date ? <p className="text-xs text-ash">{formatDate(doc.date)}</p> : null}
      </div>
      <span className="shrink-0 rounded border border-ink/30 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-ash">
        {kind === "pdf" ? "PDF" : kind === "external" ? "External ↗" : "Page"}
      </span>
    </li>
  );
}

export { formatDate };
