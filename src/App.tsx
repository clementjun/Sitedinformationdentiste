import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { About } from "./components/About";
import { AlignementDentaire } from "./components/AlignementDentaire";
import { AssainissementParodontal } from "./components/AssainissementParodontal";
import { Confidentialite } from "./components/Confidentialite";
import { Contact } from "./components/Contact";
import { EsthetiqueDentaire } from "./components/EsthetiqueDentaire";
import { FAQ } from "./components/FAQ";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MentionsLegales } from "./components/MentionsLegales";
import { MobileActionBar } from "./components/MobileActionBar";
import { NotFound } from "./components/NotFound";
import { Services } from "./components/Services";
import { SoinsPreventifs } from "./components/SoinsPreventifs";
import { TherapieHighlight } from "./components/TherapieHighlight";
import { TherapieParodontale } from "./components/TherapieParodontale";
import { PAGES, SITE_URL, type Page } from "./pages";
import { useScrollManager } from "./scroll";

function Home() {
  return (
    <>
      <Hero />
      <TherapieHighlight />
      <Services />
      <About />
      <Contact />
    </>
  );
}

function usePageMeta(pathname: string) {
  useEffect(() => {
    const page = (Object.values(PAGES) as Page[]).find((p) => p.path === pathname);
    document.title = page?.title ?? "Page introuvable - Dr Marie-Madeleine Junes";
    if (!page) return;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SITE_URL + page.path);
  }, [pathname]);
}

function Site() {
  const location = useLocation();
  // Cloudflare redirige déjà /faq/ vers /faq ; ceci couvre la navigation interne
  const pathname = location.pathname.replace(/(.)\/+$/, "$1");
  usePageMeta(pathname);
  useScrollManager();

  return (
    <div className="min-h-screen flex flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom))] min-[900px]:pb-0">
      <Header />
      <main key={pathname} className="page-enter flex-1">
        <Routes>
          <Route path={PAGES.home.path} element={<Home />} />
          <Route path={PAGES.therapieParodontale.path} element={<TherapieParodontale />} />
          <Route
            path={PAGES.assainissementParodontal.path}
            element={<AssainissementParodontal />}
          />
          <Route path={PAGES.soinsPreventifs.path} element={<SoinsPreventifs />} />
          <Route path={PAGES.esthetiqueDentaire.path} element={<EsthetiqueDentaire />} />
          <Route path={PAGES.alignementDentaire.path} element={<AlignementDentaire />} />
          <Route path={PAGES.faq.path} element={<FAQ />} />
          <Route path={PAGES.mentionsLegales.path} element={<MentionsLegales />} />
          <Route path={PAGES.confidentialite.path} element={<Confidentialite />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileActionBar />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
