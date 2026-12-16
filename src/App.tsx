import { useEffect, useState } from "react";
import { X } from "lucide-react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import DanceStyles from "./components/DanceStyles";
import Instructor from "./components/Instructor";
import Pricing from "./components/Pricing";
import LineDance from "./components/LineDance";
import Contact from "./components/Contact";
import Datenschutz from "./components/Datenschutz";
import Impressum from "./components/Impressum";
import { useReveal } from "./hooks/useReveal";

const LEGAL: Partial<Record<string, () => JSX.Element>> = {
  "#impressum": Impressum,
  "#datenschutz": Datenschutz,
};

function App() {
  const [hash, setHash] = useState<string>(window.location.hash);
  useReveal();

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const Legal = LEGAL[hash];

  // Impressum & Datenschutz öffnen als Ebene über dem Onepager – keine Unterseite.
  useEffect(() => {
    document.documentElement.style.overflow = Legal ? "hidden" : "";
  }, [Legal]);

  const closeLegal = () => {
    history.replaceState(null, "", window.location.pathname + "#kontakt");
    setHash("#kontakt");
  };

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Instructor />
        <DanceStyles />
        <Pricing />
        <LineDance />
      </main>
      <Contact />

      {Legal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 overflow-y-auto bg-night animate-fadeIn"
          onClick={(e) => {
            // „Zurück“-Links (href="#") innerhalb der Rechtstexte schließen die Ebene
            const a = (e.target as HTMLElement).closest("a");
            if (a && a.getAttribute("href") === "#") {
              e.preventDefault();
              closeLegal();
            }
          }}
        >
          <button
            type="button"
            onClick={closeLegal}
            aria-label="Schließen"
            className="fixed right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-night text-gold transition-colors hover:bg-gold hover:text-night"
          >
            <X className="h-5 w-5" />
          </button>
          <Legal />
        </div>
      )}
    </>
  );
}

export default App;
