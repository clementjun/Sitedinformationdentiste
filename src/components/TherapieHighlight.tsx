import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Link } from "react-router";
import { PAGES } from "../pages";
import { Button } from "./ui/button";

const symptoms = [
  "Saignements des gencives",
  "Gencives gonflées ou sensibles",
  "Mauvaise haleine persistante",
  "Dents qui bougent",
];

const steps = [
  "Diagnostic précis et personnalisé",
  "Traitement adapté à votre situation",
  "Suivi régulier pour des résultats durables",
];

export function TherapieHighlight() {
  return (
    <section className="py-12 lg:py-24 bg-gradient-to-b from-primary/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 lg:mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles size={18} aria-hidden="true" />
            <span className="text-sm">Notre spécialité</span>
          </div>
          <h2 className="mb-4">Thérapie Parodontale</h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto">
            Un traitement complet et personnalisé pour traiter la maladie parodontale et préserver
            votre santé bucco-dentaire
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm lg:shadow-lg border border-border p-5 sm:p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 lg:items-center">
            <div className="bg-secondary/40 p-5 sm:p-6 rounded-xl">
              <h3 className="mb-3">Vous souffrez de :</h3>
              <ul className="space-y-2">
                {symptoms.map((symptom) => (
                  <li key={symptom} className="flex gap-3">
                    <Check className="mt-0.5 w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
                    {symptom}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="lg:text-2xl mb-3">Comment fonctionne la thérapie ?</h3>
              <p className="text-muted-foreground lg:text-lg">
                La thérapie parodontale est un traitement complet qui vise à éliminer l'infection et
                l'inflammation des gencives et des tissus de soutien des dents.
              </p>
            </div>
          </div>

          <ol className="mt-8 lg:mt-12 grid md:grid-cols-3 gap-4 md:gap-8">
            {steps.map((step, index) => (
              <li key={step} className="flex md:flex-col items-center md:text-center gap-4">
                <span
                  aria-hidden="true"
                  className="flex w-10 h-10 shrink-0 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground"
                >
                  {index + 1}
                </span>
                <span className="font-medium">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-8 lg:mt-12 flex md:justify-center">
            <Button size="lg" className="w-full md:w-auto px-4 sm:px-6" asChild>
              <Link to={PAGES.therapieParodontale.path}>
                En savoir plus sur la thérapie
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
