import { Button } from "./ui/button";
import heroImage from "figma:asset/9a767330e25b207269a20a503f58285f793dd720.png";

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="accueil" className="relative min-h-[calc(100vh-4rem)] flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-5xl lg:text-6xl">La maladie parodontale n'est pas une fatalité</h1>
            <p className="text-muted-foreground max-w-xl text-xl lg:text-2xl">
              Je peux vous aider à retrouver une bouche et un sourire qui vous redonnera confiance en vous avec un traitement doux et sans douleurs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={scrollToContact}>
                Prendre rendez-vous
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  const element = document.getElementById("services");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                Nos services
              </Button>
            </div>
          </div>
          <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
            <img
              src={heroImage}
              alt="Dr M. M Junes"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}