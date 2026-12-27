import type { ComponentProps } from "react";
import { Link, useLocation } from "react-router";
import { scrollToSection } from "../scroll";

// Lien vers une section de l'accueil, depuis n'importe quelle page.
export function SectionLink({
  section,
  onClick,
  ...props
}: Omit<ComponentProps<typeof Link>, "to"> & { section: string }) {
  const { pathname, hash } = useLocation();
  const target = `#${section}`;
  return (
    <Link
      {...props}
      to={{ pathname: "/", hash: target }}
      // Recliquer sur la section courante ne doit pas empiler l'historique
      replace={pathname === "/" && hash === target}
      onClick={(event) => {
        onClick?.(event);
        if (pathname === "/" && hash === target) scrollToSection(target, "smooth");
      }}
    />
  );
}
