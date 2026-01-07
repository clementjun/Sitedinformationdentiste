import { Button } from "./ui/button";
import { Shield, Heart, Sparkles, ArrowRight } from "lucide-react";

interface TherapieHighlightProps {
  onServiceClick?: (serviceId: string) => void;
}

const benefits = [
  {
    icon: Shield,
    title: "Traitement non invasif",
    description: "Des soins doux et sans douleur pour votre confort"
  },
  {
    icon: Heart,
    title: "Résultats durables",
    description: "Une santé bucco-dentaire restaurée sur le long terme"
  },
  {
    icon: Sparkles,
    title: "Expertise reconnue",
    description: "Un savoir-faire hospitalier à votre service"
  }
];

export function TherapieHighlight({ onServiceClick }: TherapieHighlightProps = {}) {
  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-primary/5 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Sparkles size={18} />
            <span className="text-sm">Notre spécialité</span>
          </div>
          <h2 className="mb-4">Thérapie Parodontale</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Un traitement complet et personnalisé pour traiter la maladie parodontale 
            et préserver votre santé bucco-dentaire
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-border hover:shadow-md transition-shadow">
              <div className="bg-primary/10 w-14 h-14 rounded-xl flex items-center justify-center mb-4">
                <benefit.icon className="text-primary" size={28} />
              </div>
              <h3 className="text-xl mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-border p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl mb-4">Comment fonctionne la thérapie ?</h3>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  La thérapie parodontale est un traitement complet qui vise à éliminer l'infection 
                  et l'inflammation des gencives et des tissus de soutien des dents.
                </p>
                <p>
                  Grâce à des techniques modernes et douces, nous traitons efficacement la maladie 
                  parodontale pour vous aider à retrouver une bouche saine et un sourire éclatant.
                </p>
                <ul className="space-y-2 ml-4">
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Diagnostic précis et personnalisé</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Traitement adapté à votre situation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary mt-1">•</span>
                    <span>Suivi régulier pour des résultats durables</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-secondary/30 p-6 rounded-xl">
                <p className="text-lg mb-2">
                  <strong>Vous souffrez de :</strong>
                </p>
                <ul className="space-y-2 text-muted-foreground">
                  <li>✓ Saignements des gencives</li>
                  <li>✓ Gencives gonflées ou sensibles</li>
                  <li>✓ Mauvaise haleine persistante</li>
                  <li>✓ Dents qui bougent</li>
                </ul>
              </div>
              
              <Button 
                size="lg" 
                className="w-full text-lg"
                onClick={() => {
                  if (onServiceClick) {
                    onServiceClick("therapie-parodontale");
                  }
                }}
              >
                En savoir plus sur la thérapie
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
