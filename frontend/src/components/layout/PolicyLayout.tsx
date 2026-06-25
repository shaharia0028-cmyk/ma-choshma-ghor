import { ReactNode } from "react";

export function PolicyLayout({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className="container-content py-14 lg:py-20">
      <div className="max-w-3xl">
        <h1 className="font-display text-3xl font-semibold text-ink">{title}</h1>
        <p className="mt-2 text-xs text-charcoal/45">Last updated: {updated}</p>
        <div className="prose prose-sm mt-8 max-w-none text-charcoal/75 [&_h2]:font-display [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-ink [&_h2]:mt-8 [&_h2]:mb-3 [&_p]:leading-relaxed [&_ul]:space-y-1.5 [&_ul]:list-disc [&_ul]:pl-5">
          {children}
        </div>
      </div>
    </div>
  );
}
