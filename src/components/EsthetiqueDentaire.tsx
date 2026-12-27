import { CarePage } from "./CarePage";

export function EsthetiqueDentaire() {
  return (
    <CarePage title="Esthétique dentaire">
      <div className="article text-muted-foreground space-y-6">
        <div>
          <h2 className="text-foreground">Le sourire, carte de visite naturelle</h2>

          <p>
            Le blanchiment des dents est devenu une petite routine beauté, au même titre qu'un soin
            du visage. L'idée n'est plus de rendre les dents blanches à tout prix, mais de leur
            redonner éclat et homogénéité, tout en respectant l'émail.
          </p>
        </div>

        <div>
          <h2 className="text-foreground">Les nouvelles méthodes douces</h2>

          <p>
            Fini les produits trop agressifs ! Aujourd'hui, les gels à base de peroxyde d'hydrogène
            faiblement dosé ou de peroxyde de carbamide.
          </p>
        </div>

        <div>
          <h2 className="text-foreground">Le blanchiment comme soin, pas comme transformation</h2>

          <p>
            Le mot d'ordre, c'est la subtilité. L'objectif est d'obtenir un sourire plus lumineux,
            pas un blanc éclatant. En combinant une bonne hygiène bucco-dentaire, quelques séances
            légères de blanchiment et un entretien régulier, le résultat reste naturel et durable.
          </p>
        </div>
      </div>
    </CarePage>
  );
}
