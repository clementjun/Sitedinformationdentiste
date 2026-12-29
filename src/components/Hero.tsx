import { Award, CheckCircle2 } from "lucide-react";
import { Link } from "react-router";
import heroImage from "figma:asset/9a767330e25b207269a20a503f58285f793dd720.png";
import { PAGES } from "../pages";
import { BookingButton } from "./BookingButton";
import { Button } from "./ui/button";

const benefits = [
  "Traitement personnalisé et sans douleur",
  "Expertise reconnue en parodontologie",
  "Résultats durables et éprouvés",
];

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative lg:min-h-[calc(100vh-4rem)] flex items-center bg-gradient-to-b from-white to-secondary/20"
    >
      {/* Mobile : titre, portrait, texte. Ordinateur : textes à gauche, portrait à droite. */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:py-24 grid gap-6 lg:grid-cols-2 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-12 lg:gap-y-8">
        <div className="space-y-4 lg:space-y-8 lg:row-start-2">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
            <Award size={20} aria-hidden="true" />
            <span className="text-sm">Spécialiste en parodontologie</span>
          </div>
          <h1>La maladie parodontale n'est pas une fatalité</h1>
        </div>

        <div className="relative lg:col-start-2 lg:row-start-1 lg:row-span-4 lg:self-center">
          <img
            src={heroImage}
            alt="Dr Marie-Madeleine Junes - Dentiste parodontiste spécialisée dans le traitement des maladies parodontales à Versailles, Noisy-le-Roi et Paris 15e"
            width={904}
            height={676}
            className="w-full h-auto aspect-[3/2] sm:aspect-[2/1] lg:aspect-auto lg:h-[600px] object-cover object-[50%_35%] rounded-2xl shadow-lg lg:shadow-2xl"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-border max-w-xs hidden lg:block">
            <p className="text-primary mb-1">Dr Marie-Madeleine Junes</p>
            <p className="text-sm text-muted-foreground">
              Dentiste spécialisée en parodontologie, dédiée à votre santé bucco-dentaire
            </p>
          </div>
        </div>

        <div className="space-y-6 lg:space-y-8 lg:row-start-3">
          <p className="text-muted-foreground max-w-xl text-lg lg:text-xl">
            Je peux vous aider à retrouver une bouche et un sourire qui vous redonnera confiance en
            vous avec un traitement doux et sans douleurs.
          </p>
          <ul className="space-y-2 lg:space-y-3">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-foreground">
                <CheckCircle2
                  className="text-primary mt-0.5 shrink-0"
                  size={20}
                  aria-hidden="true"
                />
                {benefit}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <BookingButton size="lg" />
            <Button size="lg" variant="outline" asChild>
              <Link to={PAGES.therapieParodontale.path}>Voir la thérapie</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            ✓ Rendez-vous disponibles rapidement • Cabinets à Versailles, Noisy-le-Roi & Paris 15e
          </p>
        </div>
      </div>
    </section>
  );
}
