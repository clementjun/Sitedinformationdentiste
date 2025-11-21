import { CheckCircle } from "lucide-react";
import aboutImage from "figma:asset/604935c4dadc2e0a5c5a9209426e44aa8e5eb7dc.png";

const values = [
  "Soins de qualité avec les dernières technologies",
  "Équipe professionnelle et expérimentée",
  "Approche personnalisée pour chaque patient",
  "Environnement moderne et confortable",
  "Transparence et communication claire",
];

export function About() {
  return (
    <section id="apropos" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden order-2 lg:order-1">
            <img
              src={aboutImage}
              alt="Dr M. M Junes"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="space-y-6 order-1 lg:order-2">
            <h2>Mon approche en tant que Parodontiste</h2>
            <p className="text-muted-foreground">
              Précédemment à l'obtention de mon Diplôme de Docteur en Chirurgie Dentaire à l'Université de Paris VI, Rene Descartes, j'ai obtenu un diplôme de Technicienne en d'Analyses Médicales et Biologiques.
            </p>
            <p className="text-muted-foreground">
              Sensibilisée dans mon cursus Hospitalier et Universitaire, aux recherches des causes Inflammatoires dans le développement des Maladies Parodontales, ce sujet fût choisi dès la rédaction de ma Thèse d'exercice Doctoral.
            </p>
            <p className="text-muted-foreground">
              J'ai eu également l'opportunité de postuler à un poste de Cheffe de clinique Hospitalo-Universitaire dans le domaine de la Parodontologie, devenant ainsi enseignante à l'université et à l'Hôpital, ce qui m'a permis, dès le début de mon exercice, de développer une expertise dans ce domaine.
            </p>
            <p className="text-muted-foreground">
              J'ai tout naturellement procédé à la création de mon cabinet afin de développer mon exercice professionnel, tout d'abord en tant que chirurgien-dentiste "généraliste", tout en me spécialisant de manière continue dans le domaine de la Parodontie, puis dans l'Implantologie.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}