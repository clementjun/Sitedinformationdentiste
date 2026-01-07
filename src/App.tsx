import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { TherapieHighlight } from "./components/TherapieHighlight";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { AssainissementParodontal } from "./components/AssainissementParodontal";
import { SoinsPreventifs } from "./components/SoinsPreventifs";
import { EsthetiqueDentaire } from "./components/EsthetiqueDentaire";
import { TherapieParodontale } from "./components/TherapieParodontale";
import { AlignementDentaire } from "./components/AlignementDentaire";
import { FAQ } from "./components/FAQ";
import { useState } from "react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");

  const handleServiceClick = (serviceId: string) => {
    setCurrentPage(serviceId);
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage("home");
    setTimeout(() => {
      const servicesSection = document.getElementById("services");
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleFAQClick = () => {
    setCurrentPage("faq");
    window.scrollTo(0, 0);
  };

  if (currentPage === "assainissement-parodontal") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <AssainissementParodontal 
            onBack={handleBackToHome}
            onNavigateToTherapie={() => handleServiceClick("therapie-parodontale")}
          />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  if (currentPage === "therapie-parodontale") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <TherapieParodontale onBack={handleBackToHome} />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  if (currentPage === "soins-preventifs") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <SoinsPreventifs onBack={handleBackToHome} />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  if (currentPage === "esthetique-dentaire") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <EsthetiqueDentaire onBack={handleBackToHome} />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  if (currentPage === "alignement-dentaire") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <AlignementDentaire onBack={handleBackToHome} />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  if (currentPage === "faq") {
    return (
      <div className="min-h-screen">
        <Header onFAQClick={handleFAQClick} />
        <main>
          <FAQ onBack={handleBackToHome} />
        </main>
        <Footer onServiceClick={handleServiceClick} />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header onFAQClick={handleFAQClick} />
      <main>
        <Hero onServiceClick={handleServiceClick} />
        <TherapieHighlight onServiceClick={handleServiceClick} />
        <Services onServiceClick={handleServiceClick} />
        <About />
        <Contact />
      </main>
      <Footer onServiceClick={handleServiceClick} />
    </div>
  );
}