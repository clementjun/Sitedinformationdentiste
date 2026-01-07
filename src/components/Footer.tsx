import { MapPin, Phone, Mail } from "lucide-react";
import logo from "figma:asset/615e2b865a86e007cde88814c878b231bcbd7008.png";

interface FooterProps {
  onServiceClick?: (serviceId: string) => void;
}

export function Footer({ onServiceClick }: FooterProps = {}) {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleServiceClick = (serviceId: string) => {
    if (onServiceClick) {
      onServiceClick(serviceId);
    }
  };

  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="Dr MMJ Logo" className="h-8 w-auto" />
              <span>Dr M. M Junes</span>
            </div>
            <p className="text-white/70">
              Votre santé bucco-dentaire entre de bonnes mains.
            </p>
          </div>

          <div>
            <h4 className="mb-4">Navigation</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="hover:text-white transition-colors"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("apropos")}
                  className="hover:text-white transition-colors"
                >
                  À propos
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="hover:text-white transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Services</h4>
            <ul className="space-y-2 text-white/70">
              <li>
                <button
                  onClick={() => handleServiceClick("therapie-parodontale")}
                  className="hover:text-white transition-colors"
                >
                  Thérapie parodontale
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceClick("assainissement-parodontal")}
                  className="hover:text-white transition-colors"
                >
                  Assainissement parodontal
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceClick("soins-preventifs")}
                  className="hover:text-white transition-colors"
                >
                  Soins préventifs
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceClick("esthetique-dentaire")}
                  className="hover:text-white transition-colors"
                >
                  Esthétique dentaire
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceClick("alignement-dentaire")}
                  className="hover:text-white transition-colors"
                >
                  Alignement dentaire
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4">Contact</h4>
            <ul className="space-y-3 text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>Cabinet Dentaire<br />37 rue des États Généraux<br />78000 Versailles (tous les mardis)</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>4 rue André Lebourblanc<br />78590 Noisy le Roi (tous les lundis)</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>06 51 81 72 64</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a
                  href="mailto:drjunesmarie@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  drjunesmarie@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/70">
          <p>© {currentYear} Dr M. M Junes. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}