import { ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";

interface TherapieParodontaleProps {
  onBack: () => void;
}

export function TherapieParodontale({ onBack }: TherapieParodontaleProps) {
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

        <div className="space-y-12">
          <div>
            <h1 className="text-primary mb-2">Thérapie Parodontale</h1>
            <p className="text-muted-foreground">Assainissement parodontal & maintien de la santé bucco-dentaire</p>
          </div>
          
          <div className="prose prose-lg max-w-none space-y-8 text-muted-foreground">
            {/* Votre inquiétude actuelle */}
            <section className="space-y-4">
              <h2 className="text-foreground">Votre inquiétude actuelle</h2>
              
              <p>
                Peut-être êtes-vous dans la situation d'un de mes patients, Mr R, que j'ai pu traiter à temps avant que ses dents ne se déchaussent et que l'os de sa mâchoire ne soit durablement impacté, c'est-à-dire perdu !
              </p>
              
              <p>
                En effet, depuis plusieurs années, d'abord de manière ponctuelle puis de manière récurrente, les gencives de R devenaient de plus en plus rouges et gonflées.
                Parallèlement, il se plaignait de saignements intempestifs, notamment lors du brossage, mais pas seulement.
              </p>
              
              <p>
                Même s'il ne s'en rendait pas compte, son entourage lui a fait remarquer qu'il souffrait de mauvaise haleine. Plus grave, certaines dents se sont mises à bouger un peu puis de plus en plus.
                C'est un peu au hasard, lors d'une visite de contrôle, que j'ai pu diagnostiquer l'existence d'une maladie parodontale à un stade assez avancé, puisque malheureusement, certaines dents n'étaient plus conservables.
              </p>
              
              <p>
                Nous voyons donc que, dans cette maladie, les symptômes indolores peuvent avoir de graves conséquences. Vous vous reconnaissez dans cette situation, vous avez décidé de venir consulter un spécialiste.
              </p>
              
              <p>
                Mais vous avez peut-être déjà évoqué le problème avec votre praticien généraliste, et il a ignoré ces symptômes sans mesurer véritablement la gravité de votre situation, et vous avez de vous-même décidé de venir consulter un spécialiste ?
                Ou bien vous avez été adressé par votre praticien, qui très justement vous a dirigé vers un spécialiste qui saura prendre en charge vos problématiques, rappelées ci-dessous :
              </p>
              
              <ul className="space-y-2 ml-6 list-disc">
                <li>Gencives qui saignent lors du brossage ou spontanément</li>
                <li>Mauvaise haleine persistante (halitose)</li>
                <li>Gencives rouges, gonflées ou douloureuses</li>
                <li>Rétraction gingivale (gencives qui se rétractent → dents qui paraissent plus longues)</li>
                <li>Sensibilité dentaire (au froid, chaud, sucré, acide)</li>
                <li>Mobilité ou déplacement des dents (dents qui bougent)</li>
                <li>Douleur à la mastication</li>
                <li>Peur de perdre ses dents ou déjà perte dentaire partielle</li>
                <li>Impact esthétique (sourire affecté)</li>
                <li>Difficultés relationnelles (malaise à cause de l'haleine ou du sourire)</li>
              </ul>
            </section>

            {/* Votre sourire et la confiance retrouvée */}
            <section className="space-y-4">
              <h2 className="text-foreground">Votre sourire et la confiance retrouvée</h2>
              
              <p>
                Certaines personnes attendent trop longtemps avant de consulter, soit qu'elles ignorent totalement la gravité de leurs symptômes, pensant que c'est une fatalité.
                Mais ne pensez-vous pas que vous êtes dans une impasse ?
              </p>
              
              <p>Pour tout problème, il y a une solution.</p>
              
              <p>
                Vous pouvez changer le cours des choses et sachez qu'il existe des thérapeutes qui peuvent vous aider à retrouver une bonne santé bucco-dentaire et ce, de façon pérenne.
                Il faut simplement trouver <strong>le bon thérapeute</strong> qui saura vous redonner confiance !
              </p>
            </section>

            {/* Votre situation future */}
            <section className="space-y-4">
              <h2 className="text-foreground">Votre situation future</h2>
              <h3 className="text-foreground">Enfin une bouche saine et la confiance retrouvée</h3>
              
              <p>
                Imaginez donc un instant avoir retrouvé des dents et des gencives saines, non mobiles, qui pourraient vous permettre de retrouver confiance dans votre mastication,
                sans douleur, sans crainte de perdre vos dents, sans saignements à chacun de vos brossages ?
              </p>
              
              <p>
                Vous sentez que vous êtes sur la bonne voie et vous trouvez que beaucoup de vos symptômes ont disparu : les douleurs, les saignements, la mauvaise haleine.
                Vous ressentez à nouveau plus de stabilité de vos dents, ce qui vous assure une meilleure confiance en vous lors de la mastication ; vous avez retrouvé votre sourire que vous ne cachez plus,
                ce qui vous redonne confiance en vous. Vous pouvez ainsi retrouver de bonnes relations sociales personnelles et professionnelles en toute sérénité.
              </p>
              
              <p>
                Nous allons ensemble pouvoir pérenniser les bons résultats obtenus et vous êtes sur le point de retrouver une bonne santé buccale et croquer la vie à pleines dents.
              </p>
            </section>

            {/* La thérapie */}
            <section className="space-y-4">
              <h2 className="text-foreground">La thérapie</h2>
              <h3 className="text-foreground">L'assainissement parodontal, la thérapie faite pour vous</h3>
              
              <p>
                Vous avez atteint un degré d'exaspération ultime dans la perception de vos symptômes : douleurs et saignements des gencives de façon permanente, dents mobiles et douloureuses,
                qui compromettent vos capacités à mastiquer et vous obligent à « choisir » votre type d'alimentation, abcès à répétition, etc.
              </p>
              
              <p>
                Vous avez réalisé que vous deviez consulter un parodontiste qui comprendra vos problématiques et surtout pourra vous prodiguer les soins adaptés en ayant comme objectif votre guérison :
              </p>
              
              <ul className="space-y-2 ml-6 list-disc">
                <li>Vous êtes motivé à l'idée d'appliquer les conseils que je vais vous donner</li>
                <li>Vous êtes déterminé à faire changer les choses</li>
                <li>Vos gencives saignent, sont rouges et gonflées, vous avez une mauvaise haleine, vous avez des dents qui bougent ? <strong>Ce n'est pas une fatalité !</strong></li>
                <li>Vous avez pris la bonne décision de venir me consulter, de franchir la porte de mon cabinet</li>
                <li>Vous êtes au bon endroit pour recouvrer la guérison</li>
              </ul>
            </section>

            {/* Bilan parodontal */}
            <section className="space-y-4">
              <h2 className="text-foreground">Bilan parodontal</h2>
              
              <p>
                Nous réalisons tout d'abord un examen clinique complet : nous déterminons l'état de votre gencive et de votre os, par l'examen des radiologies.
                À l'issue de ces analyses : le diagnostic est posé, l'évaluation de la gravité est faite et le stade de progression de la maladie déterminé.
              </p>
              
              <p>Puis nous procédons au traitement proprement dit qui se décompose comme suit :</p>
            </section>

            {/* La désinfection microbienne */}
            <section className="space-y-4">
              <h3 className="text-foreground">La désinfection microbienne</h3>
              
              <p>
                Nous allons, ensemble, vous réapprendre à bien utiliser le matériel d'hygiène quotidienne bucco-dentaire : brosse à dents, produits désinfectants,
                pommades antiseptiques, brossettes interdentaires.
              </p>
              
              <p>
                Vous aurez ainsi une méthode et du matériel précis qui définissent un protocole à mettre en place chez vous afin d'optimiser et pérenniser les résultats obtenus à la suite de la thérapie.
              </p>
            </section>

            {/* Élimination du tartre et des débris */}
            <section className="space-y-4">
              <h3 className="text-foreground">Élimination du tartre et des débris</h3>
              
              <p>
                Cette élimination se fait par la technique de lithotritie : il s'agit d'éliminer les calculs tartriques sous-gingivaux que nous avons détectés,
                par l'utilisation de matériel ultrasonique de dernière génération.
              </p>
              
              <p>
                En fonction du stade de la maladie et de sa gravité, ce traitement peut être effectué en deux séances et sous anesthésie locale.
              </p>
            </section>

            {/* Élimination des bactéries présentes dans les poches gingivales profondes */}
            <section className="space-y-4">
              <h3 className="text-foreground">Élimination des bactéries présentes dans les poches gingivales profondes</h3>
              
              <p>
                Nous effectuons pour cela des « irrigations sous-gingivales » avec des produits médicamenteux antiseptiques et antibactériens.
                Nous pouvons aussi être amenés à utiliser <strong>le laser diode</strong> qui permet d'éliminer les bactéries pathogènes présentes en profondeur dans les poches gingivales responsables de la maladie parodontale.
              </p>
              
              <p>
                On obtient ainsi une réduction de l'inflammation, la fermeture des poches parodontales, ainsi que la ré-adhésion des gencives à la dent de manière hermétique.
              </p>
            </section>

            {/* Traitement médicamenteux oral */}
            <section className="space-y-4">
              <h3 className="text-foreground">Traitement médicamenteux oral</h3>
              
              <p>
                Nous adjoignons la prescription d'antibiotiques spécifiques. La guérison sera actée lors de la disparition des symptômes précédemment cités.
              </p>
              
              <p>
                Pour éviter les rechutes de réinfections, il sera indispensable de vous rendre aux visites de contrôle prévues tous les 6 mois afin de nous assurer du maintien de votre santé bucco-dentaire.
              </p>
            </section>

            {/* Séances de maintenance */}
            <section className="space-y-4">
              <h2 className="text-foreground">Séances de maintenance</h2>
              
              <p><strong>Pourquoi ces séances de maintenance ?</strong></p>
              
              <p>
                Il faut que vous sachiez que les bactéries risquent toujours de se reproduire en trop grande quantité et redevenir « pathogènes » dans un délai de 6 mois.
              </p>
              
              <p>
                Nous pourrons ainsi les éliminer et ce sera l'occasion aussi de vérifier votre motivation dans le maintien d'une bonne hygiène bucco-dentaire,
                condition nécessaire pour le maintien de la santé bucco-dentaire de façon pérenne.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}