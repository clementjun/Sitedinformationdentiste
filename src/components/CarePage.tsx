import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { PHONE_HREF, PHONE_LABEL } from "../contact";
import { BookingButton } from "./BookingButton";
import { SectionLink } from "./SectionLink";
import { TableOfContents, type TocItem } from "./TableOfContents";

interface CarePageProps {
  title: string;
  intro?: string;
  ctaTitle?: string;
  ctaText?: string;
  toc?: TocItem[];
  children: ReactNode;
}

// Gabarit commun aux pages de soins et à la FAQ.
export function CarePage({
  title,
  intro,
  ctaTitle = "Parlons de votre situation",
  ctaText = "Prenez rendez-vous pour une consultation personnalisée, à Versailles, Noisy-le-Roi ou Paris 15e.",
  toc,
  children,
}: CarePageProps) {
  const width = toc ? "max-w-6xl" : "max-w-4xl";
  return (
    <>
      <div className="bg-secondary/50 border-b border-border">
        <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 lg:pt-8 lg:pb-14`}>
          <SectionLink
            section="services"
            className="inline-flex items-center gap-2 py-2 text-primary hover:underline underline-offset-4"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Tous les soins
          </SectionLink>
          <h1 className="mt-4">{title}</h1>
          {intro && (
            <p className="mt-4 max-w-2xl text-lg lg:text-xl text-muted-foreground">{intro}</p>
          )}
          <BookingButton size="lg" className="mt-8" />
        </div>
      </div>

      <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16`}>
        {toc ? (
          <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <TableOfContents items={toc} />
            </div>
            <div>{children}</div>
          </div>
        ) : (
          children
        )}

        <div className="mt-14 rounded-2xl bg-secondary/50 border border-border p-6 sm:p-8">
          <h2 className="text-2xl">{ctaTitle}</h2>
          <p className="mt-3 text-muted-foreground">{ctaText}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BookingButton size="lg" />
            <a href={PHONE_HREF} className="py-2 text-primary hover:underline underline-offset-4">
              ou appelez le {PHONE_LABEL}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
