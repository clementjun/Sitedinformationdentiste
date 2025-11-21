import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface SoinsPreventifsprops {
  onBack: () => void;
}

export function SoinsPreventifs({ onBack }: SoinsPreventifsprops) {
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
          <h1 className="text-primary">Soins préventifs</h1>
          
          <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground">
            <div>
              <h2 className="text-primary">La désinfection microbienne</h2>
              
              <p>
                Nous allons, ensemble, vous réapprendre à bien utiliser le matériel d'hygiène quotidienne bucco-dentaire : brosse à dents /produits désinfectants, des pommades antiseptiques /brossettes interdentaires
              </p>
              
              <p>
                Vous aurez ainsi une méthode et du matériel précis qui définissent un protocole à mettre en place chez vous afin d'optimiser et pérenniser ainsi les résultats obtenus à la suite de la thérapie
              </p>
            </div>

            <div>
              <h2 className="text-primary">Élimination du tartre et débris :</h2>
              
              <p>
                Cette élimination se fait par la technique de lithotritie : il s'agit d'éliminer les calculs tartriques <strong>sous-gingivaux</strong> que nous avons détectés par l'utilisation de matériel ultrasonique de dernière génération
              </p>
              
              <p>
                En fonction du stade de la maladie et de sa gravité, ce traitement peut être effectué en deux séances et sous anesthésie locale
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
