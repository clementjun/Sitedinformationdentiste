import { CarePage } from "./CarePage";
import { Link } from "react-router";
import { PAGES } from "../pages";
import { Button } from "./ui/button";

export function AssainissementParodontal() {
  return (
    <CarePage title="L'Assainissement Parodontal, LA thérapie faite pour vous">
      <div className="article text-muted-foreground space-y-6">
        <p>
          Vous avez atteint un degré d'exaspération ultime dans la perception de vos symptômes-
          douleurs et saignements des gencives de façon permanente, dents mobiles et douloureuses,
          qui compromettent vos capacités à mastiquer et vous obligent à "choisir" votre type
          d'alimentation, accès à répétition etc.
        </p>

        <p>
          Vous avez réalisé que vous deviez consulter un parodontiste qui comprendra vos
          problématiques et surtout pourra vous prodiguer les soins adaptés en ayant comme objectif
          votre Guérison :
        </p>

        <p className="italic text-primary">
          Vous êtes motivé à l'idée d'appliquer les conseils que je vais vous donner
        </p>

        <p className="italic text-primary">Vous êtes déterminé à faire changer les choses</p>

        <p>
          <strong>
            Vos gencives saignent et sont rouges et gonflées, vous avez une mauvaise haleine, vous
            avez des dents qui bougent ? Ce n'est pas une fatalité !
          </strong>
        </p>

        <p>
          Vous avez pris la bonne décision de venir me consulter, vous avez pris la bonne décision
          de franchir la porte de mon cabinet.
        </p>

        <p>
          <strong>Vous êtes au bon endroit pour recouvrer la guérison.</strong>
        </p>

        <Button variant="outline" size="lg" asChild>
          <Link to={PAGES.therapieParodontale.path}>En savoir plus : Thérapie parodontale</Link>
        </Button>
      </div>
    </CarePage>
  );
}
