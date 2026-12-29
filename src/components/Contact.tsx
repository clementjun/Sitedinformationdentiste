import { useState, type FormEvent } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router";
import { CABINETS, EMAIL, PHONE_HREF, PHONE_LABEL } from "../contact";
import { PAGES } from "../pages";
import { BookingButton } from "./BookingButton";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-12 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with strong CTA */}
        <div className="text-center max-w-3xl mx-auto mb-8 lg:mb-12">
          <h2 className="mb-4">Prêt à retrouver un sourire sain ?</h2>
          <p className="text-lg lg:text-xl text-muted-foreground mb-8">
            Prenez rendez-vous dès aujourd'hui pour une consultation personnalisée
          </p>
          <BookingButton size="lg">Réserver sur Doctolib</BookingButton>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 lg:items-start">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-5 sm:p-6">
              {CABINETS.map((cabinet) => (
                <div key={cabinet.name} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg">{cabinet.name}</h3>
                    <p className="text-sm font-medium text-primary">{cabinet.days}</p>
                    <p className="mt-1 text-muted-foreground">
                      {cabinet.street}
                      <br />
                      {cabinet.city}
                    </p>
                    <a
                      href={cabinet.phoneHref}
                      className="inline-flex items-center gap-2 py-1 text-primary hover:underline underline-offset-4"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      {cabinet.phoneLabel}
                    </a>
                  </div>
                </div>
              ))}

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg">Email</h3>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-primary hover:underline underline-offset-4"
                  >
                    {EMAIL}
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-5 sm:p-6 gap-0 shadow-sm lg:shadow-lg">
            <h3 className="text-xl mb-2">Ou envoyez-nous un message</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Nous vous répondrons dans les plus brefs délais
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Nom complet</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Votre nom"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="votre@email.fr"
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="06 12 34 56 78"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Décrivez brièvement l'objet de votre demande..."
                  required
                  className="mt-1 min-h-[120px]"
                />
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Ne pas remplir</label>
                <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <p className="text-sm text-muted-foreground">
                N'indiquez pas d'informations médicales. Vos données servent uniquement à vous
                répondre :{" "}
                <Link
                  to={PAGES.confidentialite.path}
                  className="text-primary underline underline-offset-4"
                >
                  politique de confidentialité
                </Link>
                .
              </p>

              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
              </Button>

              <div role="status">
                {status === "sent" && (
                  <p className="text-primary">Votre message a bien été envoyé. Merci !</p>
                )}
                {status === "error" && (
                  <p className="text-destructive">
                    Votre message n'a pas pu être envoyé. Écrivez-nous à{" "}
                    <a href={`mailto:${EMAIL}`} className="underline">
                      {EMAIL}
                    </a>{" "}
                    ou appelez le{" "}
                    <a href={PHONE_HREF} className="underline">
                      {PHONE_LABEL}
                    </a>
                    .
                  </p>
                )}
              </div>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}
