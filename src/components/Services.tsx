import { ChevronRight, Droplets, Shield, Smile, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { PAGES } from "../pages";

const services = [
  {
    path: PAGES.assainissementParodontal.path,
    icon: Droplets,
    title: "Assainissement parodontal",
    description:
      "Un traitement professionnel pour maintenir vos gencives en bonne santé et prévenir les maladies parodontales.",
  },
  {
    path: PAGES.soinsPreventifs.path,
    icon: Shield,
    title: "Soins préventifs",
    description:
      "Des examens réguliers et des traitements préventifs pour éviter les problèmes dentaires futurs.",
  },
  {
    path: PAGES.esthetiqueDentaire.path,
    icon: Sparkles,
    title: "Esthétique dentaire",
    description: "Blanchiment et autres traitements pour embellir votre sourire naturellement.",
  },
  {
    path: PAGES.alignementDentaire.path,
    icon: Smile,
    title: "Alignement dentaire",
    description:
      "Des solutions orthodontiques modernes pour aligner vos dents et améliorer votre sourire.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-12 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
          <h2>Nos autres services dentaires</h2>
          <p className="text-lg text-muted-foreground mt-4">
            Une gamme complète de soins dentaires pour toute la famille, réalisés avec les
            technologies les plus récentes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {services.map(({ path, icon: Icon, title, description }) => (
            <Link
              key={path}
              to={path}
              className="group flex sm:flex-col items-start gap-4 rounded-xl border border-border bg-card p-4 sm:p-6 hover:shadow-lg hover:border-brand transition outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
            >
              <span className="flex w-11 h-11 sm:w-12 sm:h-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </span>
              <div className="flex-1">
                <h3 className="text-lg sm:text-xl">{title}</h3>
                <p className="mt-1 sm:mt-3 text-[0.9375rem] sm:text-base leading-normal text-muted-foreground">
                  {description}
                </p>
              </div>
              <ChevronRight
                className="sm:hidden self-center w-5 h-5 shrink-0 text-primary"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
