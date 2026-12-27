import { Link } from "react-router";
import { Button } from "./ui/button";

export function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center">
      <h1>Page introuvable</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Cette page n'existe pas ou a été déplacée.
      </p>
      <Button size="lg" className="mt-8" asChild>
        <Link to="/">Retour à l'accueil</Link>
      </Button>
    </div>
  );
}
