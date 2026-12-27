import { Award, ChevronDown, GraduationCap, Stethoscope } from "lucide-react";
import { useState } from "react";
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
    title: "Spécialisation continue",
    description: "Parodontie et Implantologie",
  },
];

export function About() {
  // Sur mobile, le parcours est replié ; sur ordinateur, il est toujours affiché
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section id="apropos" className="py-12 lg:py-24 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 lg:mb-12">
          <h2 className="mb-4">Dr Marie-Madeleine Junes</h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Une expertise reconnue au service de votre santé bucco-dentaire
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <img
            src={aboutImage}
            alt="Le Dr Marie-Madeleine Junes en soin, avec masque, visière et gants"
            width={1356}
            height={1686}
            loading="lazy"
            className="w-full h-60 sm:h-80 lg:h-[560px] object-cover object-[50%_25%] rounded-2xl shadow-lg lg:shadow-xl"
          />

          <div className="space-y-6">
            <ul className="divide-y divide-border rounded-xl border border-border bg-white px-5">
              {expertise.map(({ icon: Icon, title, description }) => (
                <li key={title} className="flex items-start gap-4 py-4">
                  <span className="bg-primary/10 p-2.5 rounded-lg shrink-0">
                    <Icon className="text-primary" size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg">{title}</h3>
                    <p className="mt-0.5 text-[0.9375rem] text-muted-foreground">{description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="bg-white px-5 lg:p-6 rounded-xl border border-border">
              <h3 className="text-lg">
                <span className="hidden lg:inline">Mon parcours</span>
                <button
                  type="button"
                  aria-expanded={storyOpen}
                  aria-controls="parcours"
                  onClick={() => setStoryOpen(!storyOpen)}
                  className="lg:hidden flex w-full items-center justify-between py-4 text-left"
                >
                  Mon parcours
                  <ChevronDown
                    className={`w-5 h-5 text-primary transition-transform ${storyOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <div
                id="parcours"
                className={`${storyOpen ? "block" : "hidden"} lg:block pb-5 lg:pb-0 lg:mt-4 space-y-4 text-muted-foreground`}
              >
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
