import { useState } from "react";
import { MapPin, Phone, Mail, Calendar } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
    <section id="contact" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with strong CTA */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="mb-4">Prêt à retrouver un sourire sain ?</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Prenez rendez-vous dès aujourd'hui pour une consultation personnalisée
          </p>
          <Button 
            size="lg" 
            className="text-lg px-8"
            asChild
          >
            <a
              href="https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Calendar className="mr-2" size={20} />
              Réserver sur Doctolib
            </a>
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className="p-6 space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1">Adresses</h3>
                  <p className="text-muted-foreground">
                    Cabinet Dentaire<br />
                    37 rue des États Généraux<br />
                    78000 Versailles<br />
                    (tous les mardis)
                  </p>
                  <p className="text-muted-foreground mt-3">
                    4 rue André Lebourblanc<br />
                    78590 Noisy le Roi<br />
                    (tous les lundis)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1">Téléphone</h3>
                  <p className="text-muted-foreground">06 51 81 72 64</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1">Email</h3>
                  <p className="text-muted-foreground">drjunesmarie@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="mb-1">Prendre rendez-vous</h3>
                  <a 
                    href="https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline inline-flex items-center gap-2"
                  >
                    Réserver sur Doctolib
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                </div>
              </div>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-6 shadow-lg">
            <h3 className="text-xl mb-2">Ou envoyez-nous un message</h3>
            <p className="text-sm text-muted-foreground mb-6">Nous vous répondrons dans les plus brefs délais</p>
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

              <Button type="submit" className="w-full" disabled={status === "sending"}>
                {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
              </Button>

              <div role="status">
                {status === "sent" && (
                  <p className="text-primary">Votre message a bien été envoyé. Merci !</p>
                )}
                {status === "error" && (
                  <p style={{ color: "var(--destructive)" }}>
                    Votre message n'a pas pu être envoyé. Écrivez-nous à{" "}
                    <a href="mailto:drjunesmarie@gmail.com" style={{ textDecoration: "underline" }}>
                      drjunesmarie@gmail.com
                    </a>{" "}
                    ou appelez le 06 51 81 72 64.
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