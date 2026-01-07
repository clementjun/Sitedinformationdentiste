import { Button } from "./ui/button";
import { CheckCircle2, Award, Heart } from "lucide-react";
import heroImage from "figma:asset/9a767330e25b207269a20a503f58285f793dd720.png";

interface HeroProps {
  onServiceClick?: (serviceId: string) => void;
}

export function Hero({ onServiceClick }: HeroProps = {}) {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="accueil" className="relative min-h-[calc(100vh-4rem)] flex items-center bg-gradient-to-b from-white to-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
              <Award size={20} />
              <span className="text-sm">Spécialiste en parodontologie</span>
            </div>

            {/* Main heading */}
            <h1 className="text-5xl lg:text-6xl">
              La maladie parodontale n'est pas une fatalité
            </h1>
            
            {/* Subheading */}
            <p className="text-muted-foreground max-w-xl text-xl lg:text-2xl">
              Je peux vous aider à retrouver une bouche et un sourire qui vous redonnera confiance en vous avec un traitement doux et sans douleurs.
            </p>

            {/* Benefits */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                <p className="text-foreground">Traitement personnalisé et sans douleur</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                <p className="text-foreground">Expertise reconnue en parodontologie</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-primary mt-1 flex-shrink-0" size={20} />
                <p className="text-foreground">Résultats durables et éprouvés</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="text-lg px-8" onClick={scrollToContact}>
                <Heart className="mr-2" size={20} />
                Prendre rendez-vous
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8"
                onClick={() => {
                  if (onServiceClick) {
                    onServiceClick("therapie-parodontale");
                  }
                }}
              >
                Voir la thérapie
              </Button>
            </div>

            {/* Trust indicator */}
            <p className="text-sm text-muted-foreground">
              ✓ Rendez-vous disponibles rapidement • Cabinets à Versailles & Noisy-le-Roi
            </p>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={heroImage}
                alt="Dr Marie-Madeleine Junes - Dentiste parodontiste spécialisée dans le traitement des maladies parodontales à Versailles et Noisy-le-Roi"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg border border-border max-w-xs hidden lg:block">
              <p className="text-primary mb-1">Dr Marie-Madeleine Junes</p>
              <p className="text-sm text-muted-foreground">
                Dentiste spécialisée en parodontologie, dédiée à votre santé bucco-dentaire
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}