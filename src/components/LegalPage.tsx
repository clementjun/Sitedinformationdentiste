import type { ReactNode } from "react";

// Gabarit des pages légales : lecture simple, sans appel à prendre rendez-vous.
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <div className="bg-secondary/50 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <h1>{title}</h1>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="article space-y-10 text-muted-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_h2]:text-foreground [&_section]:space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
          {children}
        </div>
      </div>
    </>
  );
}
