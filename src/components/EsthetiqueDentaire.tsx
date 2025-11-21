import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface EsthetiqueDentaireProps {
  onBack: () => void;
}

export function EsthetiqueDentaire({ onBack }: EsthetiqueDentaireProps) {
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
          <h1 className="text-primary">Esthétique dentaire</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <div>
              <h2 className="text-primary">Le sourire, carte de visite naturelle</h2>
              
              <p>
                Le blanchiment des dents est devenu une petite routine beauté, au même titre qu'un soin du visage. L'idée n'est plus de rendre les dents blanches à tout prix, mais de leur redonner éclat et homogénéité, tout en respectant l'émail.
              </p>
            </div>

            <div>
              <h2 className="text-primary">Les nouvelles méthodes douces</h2>
              
              <p>
                Fini les produits trop agressifs ! Aujourd'hui, les gels à base de peroxyde d'hydrogène faiblement dosé ou de peroxyde de carbamide.
              </p>
            </div>

            <div>
              <h2 className="text-primary">Le blanchiment comme soin, pas comme transformation</h2>
              
              <p>
                Le mot d'ordre, c'est la subtilité. L'objectif est d'obtenir un sourire plus lumineux, pas un blanc éclatant. En combinant une bonne hygiène bucco-dentaire, quelques séances légères de blanchiment et un entretien régulier, le résultat reste naturel et durable.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}