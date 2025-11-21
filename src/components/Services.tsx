import { Sparkles, Shield, Smile, Baby } from "lucide-react";
import { Card, CardHeader, CardContent } from "./ui/card";

const services = [
  {
    id: "assainissement-parodontal",
    icon: Sparkles,
    title: "Assainissement parodontal",
    description: "Un traitement professionnel pour maintenir vos gencives en bonne santé et prévenir les maladies parodontales.",
  },
  {
    id: "soins-preventifs",
    icon: Shield,
    title: "Soins préventifs",
    description: "Des examens réguliers et des traitements préventifs pour éviter les problèmes dentaires futurs.",
  },
  {
    id: "esthetique-dentaire",
    icon: Smile,
    title: "Esthétique dentaire",
    description: "Blanchiment et autres traitements pour embellir votre sourire naturellement.",
  },
  {
    id: "alignement-dentaire",
    icon: Baby,
    title: "Alignement dentaire",
    description: "Des solutions orthodontiques modernes pour aligner vos dents et améliorer votre sourire.",
  },
];

interface ServicesProps {
  onServiceClick: (serviceId: string) => void;
}

export function Services({ onServiceClick }: ServicesProps) {
  return (
    <section id="services" className="py-16 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2>Nos services dentaires</h2>
          <p className="text-muted-foreground mt-4">
            Une gamme complète de soins dentaires pour toute la famille, réalisés avec les
            technologies les plus récentes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card 
                key={index} 
                className="border-border hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => onServiceClick(service.id)}
              >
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
            );
          })}
        </div>
      </div>
    </section>
  );
}