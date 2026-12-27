import { CarePage } from "./CarePage";

export function SoinsPreventifs() {
  return (
    <CarePage title="Soins préventifs">
      <div className="article text-muted-foreground space-y-6">
        <div>
          <h2 className="text-foreground">La désinfection microbienne</h2>

          <p>
            Nous allons, ensemble, vous réapprendre à bien utiliser le matériel d'hygiène
            quotidienne bucco-dentaire : brosse à dents /produits désinfectants, des pommades
            antiseptiques /brossettes interdentaires
          </p>

          <p>
            Vous aurez ainsi une méthode et du matériel précis qui définissent un protocole à mettre
            en place chez vous afin d'optimiser et pérenniser ainsi les résultats obtenus à la suite
            de la thérapie
          </p>
        </div>

        <div>
          <h2 className="text-foreground">Élimination du tartre et débris :</h2>

          <p>
            Cette élimination se fait par la technique de lithotritie : il s'agit d'éliminer les
            calculs tartriques <strong>sous-gingivaux</strong> que nous avons détectés par
            l'utilisation de matériel ultrasonique de dernière génération
          </p>

          <p>
            En fonction du stade de la maladie et de sa gravité, ce traitement peut être effectué en
            deux séances et sous anesthésie locale
          </p>
        </div>
      </div>
    </CarePage>
  );
}
