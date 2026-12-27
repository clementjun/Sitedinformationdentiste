import { CheckCircle, GraduationCap, Stethoscope, Award } from "lucide-react";
import aboutImage from "figma:asset/604935c4dadc2e0a5c5a9209426e44aa8e5eb7dc.png";

const expertise = [
  {
    icon: GraduationCap,
    title: "Formation d'excellence",
    description: "Diplôme de Docteur en Chirurgie Dentaire - Université Paris VI René Descartes",
  },
  {
    icon: Stethoscope,
    title: "Spécialisation parodontie",
    description: "Cheffe de clinique Hospitalo-Universitaire en Parodontologie",
  },
  {
    icon: Award,
    title: "Expertise reconnue",
    description: "Spécialisation continue en Parodontie et Implantologie",
  },
];

export function About() {
  return (
    <section id="apropos" className="py-16 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title section */}
        <div className="text-center mb-12">
          <h2 className="mb-4">Dr Marie-Madeleine Junes</h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Une expertise reconnue au service de votre santé bucco-dentaire
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-xl order-2 lg:order-1">
            <img
              src={aboutImage}
              alt="Cabinet dentaire du Dr Marie-Madeleine Junes - Environnement moderne et équipement de pointe pour vos soins parodontaux"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-8 order-1 lg:order-2">
            {/* Expertise cards */}
            <div className="space-y-4">
              {expertise.map((item, index) => (
                <div key={index} className="bg-white p-5 rounded-xl shadow-sm border border-border">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg flex-shrink-0">
                      <item.icon className="text-primary" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Story section */}
            <div className="bg-white p-6 rounded-xl border border-border">
              <h3 className="text-lg mb-4">Mon parcours</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Précédemment à l'obtention de mon Diplôme de Docteur en Chirurgie Dentaire à
                  l'Université de Paris VI, René Descartes, j'ai obtenu un diplôme de Technicienne
                  en Analyses Médicales et Biologiques.
                </p>
                <p>
                  Sensibilisée dans mon cursus Hospitalier et Universitaire aux recherches des
                  causes inflammatoires dans le développement des Maladies Parodontales, ce sujet
                  fut choisi dès la rédaction de ma Thèse d'exercice Doctoral.
                </p>
                <p>
                  J'ai eu l'opportunité d'occuper un poste de Cheffe de clinique
                  Hospitalo-Universitaire en Parodontologie, me permettant de développer une
                  expertise reconnue dans ce domaine tout en enseignant à l'université et à
                  l'Hôpital.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
