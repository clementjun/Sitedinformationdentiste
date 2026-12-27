import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { CarePage } from "./CarePage";

const toc = [
  { id: "inquietude", label: "Votre inquiétude actuelle" },
  { id: "confiance", label: "Votre sourire et la confiance retrouvée" },
  { id: "situation-future", label: "Votre situation future" },
  { id: "therapie", label: "La thérapie" },
  { id: "bilan", label: "Bilan parodontal" },
  { id: "maintenance", label: "Séances de maintenance" },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="space-y-5">
      <h2 id={`${id}-titre`} className="text-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <h3 className="text-xl text-primary">{children}</h3>;
}

function CheckList({ columns = false, children }: { columns?: boolean; children: ReactNode }) {
  return (
    <ul
      className={`grid gap-x-8 gap-y-3 rounded-2xl border border-border bg-secondary/40 p-5 sm:p-7 ${columns ? "md:grid-cols-2" : ""}`}
    >
      {children}
    </ul>
  );
}

function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex gap-3 leading-normal text-foreground">
      <Check className="mt-0.5 w-5 h-5 shrink-0 text-primary" aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

function Step({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <li className="group relative pl-14 sm:pl-16 pb-10 last:pb-0">
      <span
        aria-hidden="true"
        className="absolute left-5 top-10 bottom-0 w-px bg-brand/40 group-last:hidden"
      />
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 flex w-10 h-10 items-center justify-center rounded-full bg-primary font-medium text-primary-foreground"
      >
        {number}
      </span>
      <h3 className="pt-1.5 text-foreground">{title}</h3>
      <div className="mt-3 space-y-4">{children}</div>
    </li>
  );
}

export function TherapieParodontale() {
  return (
    <CarePage
      title="Thérapie Parodontale"
      intro="Assainissement parodontal & maintien de la santé bucco-dentaire"
      toc={toc}
    >
      <div className="article text-muted-foreground space-y-14 lg:space-y-20">
        <Section id="inquietude" title="Votre inquiétude actuelle">
          <div className="space-y-4 border-l-4 border-brand pl-5 sm:pl-7">
            <p className="text-lg text-foreground">
              Peut-être êtes-vous dans la situation d'un de mes patients, Mr R, que j'ai pu traiter
              à temps avant que ses dents ne se déchaussent et que l'os de sa mâchoire ne soit
              durablement impacté, c'est-à-dire perdu !
            </p>
            <p>
              En effet, depuis plusieurs années, d'abord de manière ponctuelle puis de manière
              récurrente, les gencives de R devenaient de plus en plus rouges et gonflées.
              Parallèlement, il se plaignait de saignements intempestifs, notamment lors du
              brossage, mais pas seulement.
            </p>
            <p>
              Même s'il ne s'en rendait pas compte, son entourage lui a fait remarquer qu'il
              souffrait de mauvaise haleine. Plus grave, certaines dents se sont mises à bouger un
              peu puis de plus en plus. C'est un peu au hasard, lors d'une visite de contrôle, que
              j'ai pu diagnostiquer l'existence d'une maladie parodontale à un stade assez avancé,
              puisque malheureusement, certaines dents n'étaient plus conservables.
            </p>
          </div>

          <p>
            Nous voyons donc que, dans cette maladie, les symptômes indolores peuvent avoir de
            graves conséquences. Vous vous reconnaissez dans cette situation, vous avez décidé de
            venir consulter un spécialiste.
          </p>
          <p>
            Mais vous avez peut-être déjà évoqué le problème avec votre praticien généraliste, et il
            a ignoré ces symptômes sans mesurer véritablement la gravité de votre situation, et vous
            avez de vous-même décidé de venir consulter un spécialiste ?
          </p>
          <p>
            Ou bien vous avez été adressé par votre praticien, qui très justement vous a dirigé vers
            un spécialiste qui saura prendre en charge vos problématiques, rappelées ci-dessous :
          </p>

          <CheckList columns>
            <CheckItem>Gencives qui saignent lors du brossage ou spontanément</CheckItem>
            <CheckItem>Mauvaise haleine persistante (halitose)</CheckItem>
            <CheckItem>Gencives rouges, gonflées ou douloureuses</CheckItem>
            <CheckItem>
              Rétraction gingivale (gencives qui se rétractent → dents qui paraissent plus longues)
            </CheckItem>
            <CheckItem>Sensibilité dentaire (au froid, chaud, sucré, acide)</CheckItem>
            <CheckItem>Mobilité ou déplacement des dents (dents qui bougent)</CheckItem>
            <CheckItem>Douleur à la mastication</CheckItem>
            <CheckItem>Peur de perdre ses dents ou déjà perte dentaire partielle</CheckItem>
            <CheckItem>Impact esthétique (sourire affecté)</CheckItem>
            <CheckItem>
              Difficultés relationnelles (malaise à cause de l'haleine ou du sourire)
            </CheckItem>
          </CheckList>
        </Section>

        <Section id="confiance" title="Votre sourire et la confiance retrouvée">
          <p>
            Certaines personnes attendent trop longtemps avant de consulter, soit qu'elles ignorent
            totalement la gravité de leurs symptômes, pensant que c'est une fatalité. Mais ne
            pensez-vous pas que vous êtes dans une impasse ?
          </p>
          <p className="py-2 text-2xl leading-snug font-medium text-primary">
            Pour tout problème, il y a une solution.
          </p>
          <p>
            Vous pouvez changer le cours des choses et sachez qu'il existe des thérapeutes qui
            peuvent vous aider à retrouver une bonne santé bucco-dentaire et ce, de façon pérenne.
            Il faut simplement trouver <strong>le bon thérapeute</strong> qui saura vous redonner
            confiance !
          </p>
        </Section>

        <Section id="situation-future" title="Votre situation future">
          <Lead>Enfin une bouche saine et la confiance retrouvée</Lead>
          <p>
            Imaginez donc un instant avoir retrouvé des dents et des gencives saines, non mobiles,
            qui pourraient vous permettre de retrouver confiance dans votre mastication, sans
            douleur, sans crainte de perdre vos dents, sans saignements à chacun de vos brossages ?
          </p>
          <p>
            Vous sentez que vous êtes sur la bonne voie et vous trouvez que beaucoup de vos
            symptômes ont disparu : les douleurs, les saignements, la mauvaise haleine.
          </p>
          <p>
            Vous ressentez à nouveau plus de stabilité de vos dents, ce qui vous assure une
            meilleure confiance en vous lors de la mastication ; vous avez retrouvé votre sourire
            que vous ne cachez plus, ce qui vous redonne confiance en vous. Vous pouvez ainsi
            retrouver de bonnes relations sociales personnelles et professionnelles en toute
            sérénité.
          </p>
          <p>
            Nous allons ensemble pouvoir pérenniser les bons résultats obtenus et vous êtes sur le
            point de retrouver une bonne santé buccale et croquer la vie à pleines dents.
          </p>
        </Section>

        <Section id="therapie" title="La thérapie">
          <Lead>L'assainissement parodontal, la thérapie faite pour vous</Lead>
          <p>
            Vous avez atteint un degré d'exaspération ultime dans la perception de vos symptômes :
            douleurs et saignements des gencives de façon permanente, dents mobiles et douloureuses,
            qui compromettent vos capacités à mastiquer et vous obligent à « choisir » votre type
            d'alimentation, abcès à répétition, etc.
          </p>
          <p>
            Vous avez réalisé que vous deviez consulter un parodontiste qui comprendra vos
            problématiques et surtout pourra vous prodiguer les soins adaptés en ayant comme
            objectif votre guérison :
          </p>
          <CheckList>
            <CheckItem>
              Vous êtes motivé à l'idée d'appliquer les conseils que je vais vous donner
            </CheckItem>
            <CheckItem>Vous êtes déterminé à faire changer les choses</CheckItem>
            <CheckItem>
              Vos gencives saignent, sont rouges et gonflées, vous avez une mauvaise haleine, vous
              avez des dents qui bougent ? <strong>Ce n'est pas une fatalité !</strong>
            </CheckItem>
            <CheckItem>
              Vous avez pris la bonne décision de venir me consulter, de franchir la porte de mon
              cabinet
            </CheckItem>
            <CheckItem>Vous êtes au bon endroit pour recouvrer la guérison</CheckItem>
          </CheckList>
        </Section>

        <Section id="bilan" title="Bilan parodontal">
          <p>
            Nous réalisons tout d'abord un examen clinique complet : nous déterminons l'état de
            votre gencive et de votre os, par l'examen des radiologies. À l'issue de ces analyses :
            le diagnostic est posé, l'évaluation de la gravité est faite et le stade de progression
            de la maladie déterminé.
          </p>
          <p>Puis nous procédons au traitement proprement dit qui se décompose comme suit :</p>

          <ol className="pt-4">
            <Step number={1} title="La désinfection microbienne">
              <p>
                Nous allons, ensemble, vous réapprendre à bien utiliser le matériel d'hygiène
                quotidienne bucco-dentaire : brosse à dents, produits désinfectants, pommades
                antiseptiques, brossettes interdentaires.
              </p>
              <p>
                Vous aurez ainsi une méthode et du matériel précis qui définissent un protocole à
                mettre en place chez vous afin d'optimiser et pérenniser les résultats obtenus à la
                suite de la thérapie.
              </p>
            </Step>
            <Step number={2} title="Élimination du tartre et des débris">
              <p>
                Cette élimination se fait par la technique de lithotritie : il s'agit d'éliminer les
                calculs tartriques sous-gingivaux que nous avons détectés, par l'utilisation de
                matériel ultrasonique de dernière génération.
              </p>
              <p>
                En fonction du stade de la maladie et de sa gravité, ce traitement peut être
                effectué en deux séances et sous anesthésie locale.
              </p>
            </Step>
            <Step
              number={3}
              title="Élimination des bactéries présentes dans les poches gingivales profondes"
            >
              <p>
                Nous effectuons pour cela des « irrigations sous-gingivales » avec des produits
                médicamenteux antiseptiques et antibactériens. Nous pouvons aussi être amenés à
                utiliser <strong>le laser diode</strong> qui permet d'éliminer les bactéries
                pathogènes présentes en profondeur dans les poches gingivales responsables de la
                maladie parodontale.
              </p>
              <p>
                On obtient ainsi une réduction de l'inflammation, la fermeture des poches
                parodontales, ainsi que la ré-adhésion des gencives à la dent de manière hermétique.
              </p>
            </Step>
            <Step number={4} title="Traitement médicamenteux oral">
              <p>
                Nous adjoignons la prescription d'antibiotiques spécifiques. La guérison sera actée
                lors de la disparition des symptômes précédemment cités.
              </p>
              <p>
                Pour éviter les rechutes de réinfections, il sera indispensable de vous rendre aux
                visites de contrôle prévues tous les 6 mois afin de nous assurer du maintien de
                votre santé bucco-dentaire.
              </p>
            </Step>
          </ol>
        </Section>

        <Section id="maintenance" title="Séances de maintenance">
          <p className="text-xl font-medium text-primary">Pourquoi ces séances de maintenance ?</p>
          <p>
            Il faut que vous sachiez que les bactéries risquent toujours de se reproduire en trop
            grande quantité et redevenir « pathogènes » dans un délai de 6 mois.
          </p>
          <p>
            Nous pourrons ainsi les éliminer et ce sera l'occasion aussi de vérifier votre
            motivation dans le maintien d'une bonne hygiène bucco-dentaire, condition nécessaire
            pour le maintien de la santé bucco-dentaire de façon pérenne.
          </p>
        </Section>
      </div>
    </CarePage>
  );
}
