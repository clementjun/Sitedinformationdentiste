import { MapPin, Mail } from "lucide-react";
import { Link } from "react-router";
import { CABINETS } from "../contact";
import { PAGES } from "../pages";
import { SectionLink } from "./SectionLink";
import logo from "figma:asset/615e2b865a86e007cde88814c878b231bcbd7008.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt="" className="h-8 w-auto" />
              <span>Dr M. M Junes</span>
            </div>
            <p className="text-white/70">Votre santé bucco-dentaire entre de bonnes mains.</p>
          </div>

          <div>
            <h2 className="mb-4 text-base tracking-normal">Navigation</h2>
            <ul className="space-y-1 text-white/70">
              <li>
                <SectionLink
                  section="services"
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Services
                </SectionLink>
              </li>
              <li>
                <SectionLink
                  section="apropos"
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  À propos
                </SectionLink>
              </li>
              <li>
                <SectionLink
                  section="contact"
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Contact
                </SectionLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-base tracking-normal">Services</h2>
            <ul className="space-y-1 text-white/70">
              <li>
                <Link
                  to={PAGES.therapieParodontale.path}
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Thérapie parodontale
                </Link>
              </li>
              <li>
                <Link
                  to={PAGES.assainissementParodontal.path}
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Assainissement parodontal
                </Link>
              </li>
              <li>
                <Link
                  to={PAGES.soinsPreventifs.path}
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Soins préventifs
                </Link>
              </li>
              <li>
                <Link
                  to={PAGES.esthetiqueDentaire.path}
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Esthétique dentaire
                </Link>
              </li>
              <li>
                <Link
                  to={PAGES.alignementDentaire.path}
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  Alignement dentaire
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-base tracking-normal">Contact</h2>
            <ul className="space-y-3 text-white/70">
              {CABINETS.map((cabinet) => (
                <li key={cabinet.name} className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" aria-hidden="true" />
                  <div>
                    <span className="text-white">{cabinet.name}</span>
                    <br />
                    {cabinet.street}
                    <br />
                    {cabinet.city}
                    <br />
                    {cabinet.days}
                    <br />
                    <a
                      href={cabinet.phoneHref}
                      className="inline-block py-1 hover:text-white transition-colors"
                    >
                      {cabinet.phoneLabel}
                    </a>
                  </div>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <a
                  href="mailto:drjunesmarie@gmail.com"
                  className="inline-block py-1 hover:text-white transition-colors"
                >
                  drjunesmarie@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/70">
          <p>© {currentYear} Dr M. M Junes. Tous droits réservés.</p>
          <p className="mt-2 flex flex-wrap justify-center gap-x-6">
            <Link
              to={PAGES.mentionsLegales.path}
              className="inline-block py-1 hover:text-white transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              to={PAGES.confidentialite.path}
              className="inline-block py-1 hover:text-white transition-colors"
            >
              Confidentialité
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
