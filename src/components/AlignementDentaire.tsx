import { CarePage } from "./CarePage";

export function AlignementDentaire() {
  return (
    <CarePage
      title="Alignement dentaire"
      intro="Retrouvez un sourire éclatant et harmonieux"
      ctaTitle="Prêt(e) à transformer votre sourire ?"
      ctaText="Prenez rendez-vous pour un diagnostic personnalisé et découvrez les solutions d'alignement adaptées à vos besoins."
    >
      <div className="article text-muted-foreground space-y-6">
        <p>L'importance d'un beau sourire contribue à une apparence plus esthétique.</p>
        <p>
          Des dents bien alignées, blanches et en bonne santé améliorent l'estime de soi, la
          confiance en soi et l'image personnelle.
        </p>
        <div>
          <h2 className="text-foreground">Mon accompagnement personnalisé</h2>
          <p>
            Je suis la spécialiste qui pourra vous apporter la solution adaptée après la réalisation
            de l'étude diagnostic.
          </p>
        </div>
        <p>
          Les meilleures techniques d'alignement dentaire vous seront proposées pour retrouver un
          sourire éclatant de santé.
        </p>
        <p>
          Ensemble, nous mettrons en place la meilleure solution pour vous offrir un sourire
          éclatant et d'une brillance naturelle.
        </p>
      </div>
    </CarePage>
  );
}
