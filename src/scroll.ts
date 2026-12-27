import { useEffect, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router";

export function scrollToSection(hash: string, behavior: ScrollBehavior) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(hash.slice(1))
    ?.scrollIntoView({ behavior: reduced ? "instant" : behavior });
}

// Nouvelle page : on arrive en haut. Section de la page courante : défilement doux.
// Retour ou Suivant : on retrouve la position quittée.
export function useScrollManager() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const currentKey = useRef(key);
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const save = () => positions.current.set(currentKey.current, window.scrollY);
    // Au rechargement, on laisse le navigateur restaurer la position
    const release = () => {
      window.history.scrollRestoration = "auto";
    };
    window.addEventListener("scroll", save, { passive: true });
    window.addEventListener("pagehide", release);
    return () => {
      window.removeEventListener("scroll", save);
      window.removeEventListener("pagehide", release);
    };
  }, []);

  useLayoutEffect(() => {
    const firstRender = previousPath.current === null;
    const samePath = previousPath.current === pathname;
    previousPath.current = pathname;
    currentKey.current = key;

    if (firstRender) {
      if (hash) scrollToSection(hash, "instant");
      return;
    }
    window.history.scrollRestoration = "manual";

    const saved = positions.current.get(key);
    if (navigationType === "POP" && saved !== undefined) {
      window.scrollTo({ top: saved, behavior: "instant" });
    } else if (hash) {
      scrollToSection(hash, samePath ? "smooth" : "instant");
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [key, pathname, hash, navigationType]);
}
