import { ArrowLeft, HelpCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { useEffect } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

interface FAQProps {
  onBack: () => void;
}

const faqData = [
  {
    question: "Quels sont vos tarifs ?",
    answer: "Les tarifs de ces soins seront déterminés à l'issue du diagnostic posé, donc à la suite de la consultation de \"BILAN DENTAIRE\". Mais sachez que avant toute intervention technique, un DEVIS vous sera remis. Aucune intervention ne sera entreprise sans votre accord et acceptation du devis."
  },
  {
    question: "Êtes-vous remboursé par la sécurité sociale ?",
    answer: "La sécurité sociale ne rembourse qu'en partie les soins de parodontie, nous pouvons vous fournir une facture à destinée à votre mutuelle qui pourra, le cas échéant, vous prendre en charge partiellement conformément à votre contrat de garanties."
  },
  {
    question: "Pourquoi suivre une thérapie ? En quoi ça m'aidera ?",
    answer: "Vous l'aurez compris, le but de cette thérapie est de vous aider à recouvrer une bonne santé parodontale - de faire disparaître tous ces symptômes qui vous empoisonnent la vie de tous les jours et qui nuisent également à votre santé générale. La Parodontite est une maladie d'origine bactérienne qui se soigne et se guérit. Ce qui est pour vous une bonne nouvelle."
  }
];

export function FAQ({ onBack }: FAQProps) {
  useEffect(() => {
    // Add FAQ Schema for SEO
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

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
            Retour
          </Button>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center">
              <HelpCircle className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-white">Questions fréquentes</h1>
              <p className="text-white/90 mt-2">
                Trouvez les réponses à vos questions
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="p-8">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Quels sont vos tarifs ?</AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground mb-4">
                  Les tarifs de ces soins seront déterminés à l'issue du diagnostic posé, donc à la suite de la consultation de "BILAN DENTAIRE".
                </p>
                <p className="text-muted-foreground">
                  Mais sachez que avant toute intervention technique, un DEVIS vous sera remis. Aucune intervention ne sera entreprise sans votre accord et acceptation du devis.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger>
                Êtes-vous remboursé par la sécurité sociale ?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground">
                  La sécurité sociale ne rembourse qu'en partie les soins de parodontie, nous pouvons vous fournir une facture à destinée à votre mutuelle qui pourra, le cas échéant, vous prendre en charge partiellement conformément à votre contrat de garanties.
                </p>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger>
                Pourquoi suivre une thérapie ? En quoi ça m'aidera ?
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-muted-foreground mb-4">
                  Vous l'aurez compris, le but de cette thérapie est de vous aider à recouvrer une bonne santé parodontale - de faire disparaître tous ces symptômes qui vous empoisonnent la vie de tous les jours et qui nuisent également à votre santé générale.
                </p>
                <p className="text-muted-foreground mb-4">
                  La Parodontite est une maladie d'origine bactérienne qui se soigne et se guérit.
                </p>
                <p className="text-muted-foreground">
                  Ce qui est pour vous une bonne nouvelle.
                </p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-12 p-6 bg-secondary/30 rounded-lg">
            <h3 className="mb-4">Vous avez d'autres questions ?</h3>
            <p className="text-muted-foreground mb-6">
              N'hésitez pas à nous contacter pour toute question supplémentaire. Nous serons ravis de vous répondre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild>
                <a href="mailto:drjunesmarie@gmail.com">
                  Nous contacter
                </a>
              </Button>
              <Button variant="outline" asChild>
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