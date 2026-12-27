import { Sparkles, Shield, Smile, Baby } from "lucide-react";
import { Link } from "react-router";
import { PAGES } from "../pages";
import { Card, CardHeader, CardContent } from "./ui/card";

const services = [
  {
    path: PAGES.assainissementParodontal.path,
    icon: Sparkles,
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
    icon: Smile,
    title: "Esthétique dentaire",
    description: "Blanchiment et autres traitements pour embellir votre sourire naturellement.",
  },
  {
    path: PAGES.alignementDentaire.path,
    icon: Baby,
    title: "Alignement dentaire",
    description:
      "Des solutions orthodontiques modernes pour aligner vos dents et améliorer votre sourire.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2>Nos autres services dentaires</h2>
          <p className="text-lg text-muted-foreground mt-4">
            Une gamme complète de soins dentaires pour toute la famille, réalisés avec les
            technologies les plus récentes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link
                key={service.path}
                to={service.path}
                className="group rounded-xl outline-none focus-visible:ring-[3px] focus-visible:ring-ring"
              >
                <Card className="h-full border-border group-hover:shadow-lg group-hover:border-brand transition">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3>{service.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
