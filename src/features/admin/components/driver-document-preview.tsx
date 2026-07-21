import { FileCheck2, ImageIcon } from "lucide-react";

export function DriverDocumentPreview({
  title,
  fileLabel,
  available,
}: {
  title: string;
  fileLabel: string;
  available: boolean;
}) {
  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex aspect-[16/9] items-center justify-center rounded-lg bg-slate-100 text-slate-400">
        {available ? <FileCheck2 className="size-10 text-ivogo-green" aria-hidden="true" /> : <ImageIcon className="size-10" aria-hidden="true" />}
      </div>
      <p className="mt-3 font-semibold text-ivogo-black">{title}</p>
      <p className="mt-1 text-sm text-slate-500">{available ? fileLabel : "Document manquant"}</p>
    </article>
  );
}
