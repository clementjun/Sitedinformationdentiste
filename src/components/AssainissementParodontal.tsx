import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface AssainissementParodontalProps {
  onBack: () => void;
  onNavigateToTherapie?: () => void;
}

export function AssainissementParodontal({ onBack, onNavigateToTherapie }: AssainissementParodontalProps) {
  return (
    <div className="min-h-screen pt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-8 flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux services
        </Button>

        <div className="space-y-8">
          <h1 className="text-primary">L'Assainissement Parodontal, LA thérapie faite pour vous</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <p>
              Vous avez atteint un degré d'exaspération ultime dans la perception de vos symptômes- douleurs et saignements des gencives de façon permanente, dents mobiles et douloureuses, qui compromettent vos capacités à mastiquer et vous obligent à "choisir" votre type d'alimentation, accès à répétition etc.
            </p>
            
            <p>
              Vous avez réalisé que vous deviez consulter un parodontiste qui comprendra vos problématiques et surtout pourra vous prodiguer les soins adaptés en ayant comme objectif votre Guérison :
            </p>
            
            <p className="italic text-primary">
              Vous êtes motivé à l'idée d'appliquer les conseils que je vais vous donner
            </p>
            
            <p className="italic text-primary">
              Vous êtes déterminé à faire changer les choses
            </p>
            
            <p>
              <strong>Vos gencives saignent et sont rouges et gonflées, vous avez une mauvaise haleine, vous avez des dents qui bougent ? Ce n'est pas une fatalité !</strong>
            </p>
            
            <p>
              Vous avez pris la bonne décision de venir me consulter, vous avez pris la bonne décision de franchir la porte de mon cabinet.
            </p>
            
            <p>
              <strong>Vous êtes au bon endroit pour recouvrer la guérison.</strong>
            </p>

            {onNavigateToTherapie && (
              <div className="mt-8 pt-8 border-t border-border">
                <Button 
                  onClick={onNavigateToTherapie}
                  className="w-full sm:w-auto"
                >
                  En savoir plus : Thérapie parodontale
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}