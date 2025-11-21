import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import logo from "figma:asset/615e2b865a86e007cde88814c878b231bcbd7008.png";

interface HeaderProps {
  onFAQClick?: () => void;
}

export function Header({ onFAQClick }: HeaderProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const handleFAQClick = () => {
    if (onFAQClick) {
      onFAQClick();
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Dr MMJ Logo" className="h-10 w-auto" />
            <span className="text-foreground">Dr M. M Junes</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("accueil")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("apropos")}
              className="text-foreground hover:text-primary transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </button>
            <button
              onClick={handleFAQClick}
              className="text-foreground hover:text-primary transition-colors"
            >
              FAQ
            </button>
            <Button asChild>
              <a
                href="https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prendre rendez-vous
              </a>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button
              onClick={() => scrollToSection("accueil")}
              className="block w-full text-left px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="block w-full text-left px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection("apropos")}
              className="block w-full text-left px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors"
            >
              À propos
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors"
            >
              Contact
            </button>
            <button
              onClick={handleFAQClick}
              className="block w-full text-left px-4 py-2 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors"
            >
              FAQ
            </button>
            <Button asChild className="w-full">
              <a
                href="https://www.doctolib.fr/dentiste/noisy-le-roi/marie-madeleine-junes-versailles/booking/motives?specialityId=1&telehealth=false&placeId=practice-69006&pid=practice-69006&profile_skipped=true&bookingFunnelSource=external_referral"
                target="_blank"
                rel="noopener noreferrer"
              >
                Prendre rendez-vous
              </a>
            </Button>
          </div>
        )}
      </nav>
    </header>
  );
}