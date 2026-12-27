import { CarePage } from "./CarePage";
import { useEffect } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const faqData = [
  {
    question: "Quels sont vos tarifs ?",
    answer:
      'Les tarifs de ces soins seront déterminés à l\'issue du diagnostic posé, donc à la suite de la consultation de "BILAN DENTAIRE". Mais sachez que avant toute intervention technique, un DEVIS vous sera remis. Aucune intervention ne sera entreprise sans votre accord et acceptation du devis.',
  },
  {
    question: "Êtes-vous remboursé par la sécurité sociale ?",
    answer:
      "La sécurité sociale ne rembourse qu'en partie les soins de parodontie, nous pouvons vous fournir une facture à destinée à votre mutuelle qui pourra, le cas échéant, vous prendre en charge partiellement conformément à votre contrat de garanties.",
  },
  {
    question: "Pourquoi suivre une thérapie ? En quoi ça m'aidera ?",
    answer:
      "Vous l'aurez compris, le but de cette thérapie est de vous aider à recouvrer une bonne santé parodontale - de faire disparaître tous ces symptômes qui vous empoisonnent la vie de tous les jours et qui nuisent également à votre santé générale. La Parodontite est une maladie d'origine bactérienne qui se soigne et se guérit. Ce qui est pour vous une bonne nouvelle.",
  },
];

export function FAQ() {
  useEffect(() => {
    // Add FAQ Schema for SEO
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqData.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <CarePage
      title="Questions fréquentes"
      intro="Trouvez les réponses à vos questions"
      ctaTitle="Vous avez d'autres questions ?"
      ctaText="N'hésitez pas à nous contacter pour toute question supplémentaire. Nous serons ravis de vous répondre."
    >
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="item-1">
          <AccordionTrigger className="text-lg">Quels sont vos tarifs ?</AccordionTrigger>
          <AccordionContent className="text-base">
            <p className="text-muted-foreground mb-4">
              Les tarifs de ces soins seront déterminés à l'issue du diagnostic posé, donc à la
              suite de la consultation de "BILAN DENTAIRE".
            </p>
            <p className="text-muted-foreground">
              Mais sachez que avant toute intervention technique, un DEVIS vous sera remis. Aucune
              intervention ne sera entreprise sans votre accord et acceptation du devis.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-2">
          <AccordionTrigger className="text-lg">
            Êtes-vous remboursé par la sécurité sociale ?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            <p className="text-muted-foreground">
              La sécurité sociale ne rembourse qu'en partie les soins de parodontie, nous pouvons
              vous fournir une facture à destinée à votre mutuelle qui pourra, le cas échéant, vous
              prendre en charge partiellement conformément à votre contrat de garanties.
            </p>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="item-3">
          <AccordionTrigger className="text-lg">
            Pourquoi suivre une thérapie ? En quoi ça m'aidera ?
          </AccordionTrigger>
          <AccordionContent className="text-base">
            <p className="text-muted-foreground mb-4">
              Vous l'aurez compris, le but de cette thérapie est de vous aider à recouvrer une bonne
              santé parodontale - de faire disparaître tous ces symptômes qui vous empoisonnent la
              vie de tous les jours et qui nuisent également à votre santé générale.
            </p>
            <p className="text-muted-foreground mb-4">
              La Parodontite est une maladie d'origine bactérienne qui se soigne et se guérit.
            </p>
            <p className="text-muted-foreground">Ce qui est pour vous une bonne nouvelle.</p>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </CarePage>
  );
}
