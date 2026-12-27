import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import logo from "figma:asset/615e2b865a86e007cde88814c878b231bcbd7008.png";
import { PAGES } from "../pages";
import { BookingButton } from "./BookingButton";
import { SectionLink } from "./SectionLink";

const sections = [
  { id: "accueil", label: "Accueil" },
  { id: "services", label: "Services" },
  { id: "apropos", label: "À propos" },
  { id: "contact", label: "Contact" },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { key } = useLocation();
  useEffect(() => setMenuOpen(false), [key]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const links = (className: string) => (
    <>
      {sections.map(({ id, label }) => (
        <SectionLink key={id} section={id} className={className} onClick={() => setMenuOpen(false)}>
          {label}
        </SectionLink>
      ))}
      <NavLink to={PAGES.faq.path} className={`${className} aria-[current=page]:text-primary`}>
        FAQ
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <nav aria-label="Navigation principale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-3 text-foreground">
            <img src={logo} alt="" className="h-10 w-auto" />
            <span className="font-medium whitespace-nowrap">Dr M. M Junes</span>
          </Link>

          <div className="hidden min-[900px]:flex items-center gap-5 lg:gap-8 whitespace-nowrap">
            {links("py-2 text-foreground hover:text-primary transition-colors")}
            <BookingButton />
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            className="min-[900px]:hidden p-2.5 -mr-2.5 text-foreground hover:text-primary transition-colors"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {menuOpen && (
          <div id="menu-mobile" className="min-[900px]:hidden pb-4">
            {links(
              "block px-4 py-3 text-foreground hover:text-primary hover:bg-secondary/50 rounded transition-colors",
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
