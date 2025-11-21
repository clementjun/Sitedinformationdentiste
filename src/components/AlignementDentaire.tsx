import { ArrowLeft, Smile } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface AlignementDentaireProps {
  onBack: () => void;
}

export function AlignementDentaire({ onBack }: AlignementDentaireProps) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button
            variant="ghost"
            onClick={onBack}
            className="text-white hover:bg-white/10 mb-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux services
          </Button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <Smile className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-white">Alignement dentaire</h1>
              <p className="text-white/90 mt-2">
                Retrouvez un sourire éclatant et harmonieux
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-8">
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground">
              L'importance d'un beau sourire contribue à une apparence plus esthétique.
            </p>

            <p className="text-muted-foreground mt-4">
              Des dents bien alignées, blanches et en bonne santé améliorent l'estime de soi, la confiance en soi et l'image personnelle.
            </p>

            <div className="bg-primary/5 p-6 rounded-lg mt-8 mb-8">
              <h3 className="text-primary mb-4">Mon accompagnement personnalisé</h3>
              <p className="text-muted-foreground">
                Je suis la spécialiste qui pourra vous apporter la solution adaptée après la réalisation de l'étude diagnostic.
              </p>
            </div>

            <p className="text-muted-foreground">
              Les meilleures techniques d'alignement dentaire vous seront proposées pour retrouver un sourire éclatant de santé.
            </p>

            <p className="text-muted-foreground mt-4">
              Ensemble, nous mettrons en place la meilleure solution pour vous offrir un sourire éclatant et d'une brillance naturelle.
            </p>

            <div className="mt-12 p-6 bg-secondary/30 rounded-lg">
              <h3 className="mb-4">Prêt(e) à transformer votre sourire ?</h3>
              <p className="text-muted-foreground mb-6">
                Prenez rendez-vous pour un diagnostic personnalisé et découvrez les solutions d'alignement adaptées à vos besoins.
              </p>
              <Button asChild>
                <a
                  href="https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Prendre rendez-vous
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
