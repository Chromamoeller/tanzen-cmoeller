import { useState } from "react";
import { Plus } from "lucide-react";
import WalzPic from "../assets/KIBilder/Walzer.png";
import TangoPic from "../assets/KIBilder/Tango.png";
import SalsaPic from "../assets/KIBilder/Chachacha.png";
import FoxPic from "../assets/KIBilder/Discofox.png";
import SectionHeading from "./SectionHeading";
import { privateLessonMail } from "../lib/contact";

interface DanceStyle {
  id: string;
  name: string;
  tag: string;
  description: string;
  image: string;
  characteristics: string[];
  benefits: string[];
}

const danceStyles: DanceStyle[] = [
  {
    id: "waltz",
    name: "Walzer",
    tag: "Standard",
    description:
      "Der eleganteste und grundlegendste aller Standardtänze – perfekt für Hochzeiten und festliche Anlässe.",
    image: WalzPic,
    characteristics: ["Sanft und fließend", "3/4-Takt", "Technik des Hebens und Senkens", "Romantisch und anmutig"],
    benefits: ["Verbessert die Körperhaltung", "Stärkt das Selbstvertrauen", "Perfekt für Hochzeiten", "Fördert die Koordination"],
  },
  {
    id: "tango",
    name: "Tango",
    tag: "Standard",
    description:
      "Leidenschaftlich und dramatisch – der Tango ist ein Tanz der Verbindung und intensiven Ausdruckskraft.",
    image: TangoPic,
    characteristics: ["Präzise Bewegungen", "Enge Tanzhaltung", "Dramatische Pausen", "Intensive Verbindung"],
    benefits: ["Fördert Vertrauen", "Verbessert die Konzentration", "Stärkt das musikalische Empfinden", "Entwickelt Kraft"],
  },
  {
    id: "chachacha",
    name: "Chachacha",
    tag: "Latein",
    description:
      "Ein energiegeladener lateinamerikanischer Tanz, der Freude, Rhythmus und lebendige Kultur auf die Tanzfläche bringt.",
    image: SalsaPic,
    characteristics: ["Schnelle Fußarbeit", "Hüftbewegungen", "Drehungen mit dem Partner", "Rhythmisch und unterhaltsam"],
    benefits: ["Tolles Cardiotraining", "Hebt die Stimmung", "Geselliges Tanzen", "Verbessert das Rhythmusgefühl"],
  },
  {
    id: "discofox",
    name: "Discofox",
    tag: "Partytanz",
    description:
      "Aufregend und klassisch – der Discofox ist ideal für geselliges Tanzen und besondere Anlässe.",
    image: FoxPic,
    characteristics: ["Peppig und befreiend", "Leicht zu lernen", "Vielseitig zur Musik einsetzbar"],
    benefits: ["Einfach zu verstehen und zu lernen", "Großartig für Partys", "Fördert soziale Interaktion", "Zeitlos"],
  },
];

/** Gerahmtes Kunstdruck-Bild (die Illustrationen haben einen hellen Papierton). */
function Print({ s, className = "" }: { s: DanceStyle; className?: string }) {
  return (
    <div className={`border border-gold/40 bg-night-raise p-3 md:p-4 ${className}`}>
      <img src={s.image} alt={`Illustration ${s.name}`} className="aspect-[4/3] w-full object-cover" />
    </div>
  );
}

function Details({ s }: { s: DanceStyle }) {
  return (
    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
      <div>
        <p className="eyebrow mb-4">Merkmale</p>
        <ul className="space-y-2 text-[15px] text-ivory-soft">
          {s.characteristics.map((c) => (
            <li key={c} className="flex gap-3">
              <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/60" />
              {c}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow mb-4">Was es dir bringt</p>
        <ul className="space-y-2 text-[15px] text-ivory-soft">
          {s.benefits.map((b) => (
            <li key={b} className="flex gap-3">
              <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/60" />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function DanceStyles() {
  const [active, setActive] = useState(0);
  const current = danceStyles[active];

  return (
    <section id="taenze" className="scroll-mt-20 border-t border-gold/15 bg-night-soft py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHeading
          numeral="II"
          label="Repertoire"
          title={
            <>
              Welcher Tanz <em className="text-gold-light">passt zu dir?</em>
            </>
          }
          intro="Jeder Tanz hat seinen eigenen Charakter. Vier von den zehn Tänzen, die ich unterrichte – wähle einen aus und lerne ihn kennen."
        />

        <div className="reveal grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          {/* Liste der Tänze */}
          <ol className="border-t border-gold/20 lg:col-span-5">
            {danceStyles.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id} className="border-b border-gold/20">
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => window.matchMedia("(min-width: 1024px)").matches && setActive(i)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline gap-5 py-6 text-left md:py-8"
                  >
                    <span className={`font-serif text-base italic transition-colors ${isActive ? "text-gold" : "text-ivory-mute"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-serif text-5xl transition-all duration-500 md:text-6xl ${
                        isActive ? "translate-x-2 text-ivory" : "text-ivory/40 group-hover:text-ivory/70"
                      }`}
                    >
                      {s.name}
                    </span>
                    <span className="hidden text-[11px] uppercase tracking-[0.25em] text-ivory-mute sm:inline">{s.tag}</span>
                    <Plus
                      strokeWidth={1.25}
                      className={`h-5 w-5 self-center text-gold transition-transform duration-500 lg:hidden ${isActive ? "rotate-45" : ""}`}
                    />
                  </button>

                  {/* Mobil: Details direkt unter dem Namen */}
                  {isActive && (
                    <div className="pb-10 animate-fadeIn lg:hidden">
                      <Print s={s} />
                      <p className="mt-6 font-serif text-xl italic leading-snug text-ivory">{s.description}</p>
                      <div className="mt-8">
                        <Details s={s} />
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Desktop: großes Detail-Panel */}
          <div className="hidden lg:col-span-7 lg:block">
            <div key={current.id} className="sticky top-28 animate-fadeIn">
              <Print s={current} />
              <p className="mt-8 font-serif text-2xl italic leading-snug text-ivory">{current.description}</p>
              <div className="mt-10">
                <Details s={current} />
              </div>
            </div>
          </div>
        </div>

        <div className="reveal mt-24 flex flex-col items-center gap-8 border border-gold/25 px-6 py-12 text-center md:flex-row md:justify-between md:px-12 md:text-left">
          <div>
            <p className="eyebrow">Noch unsicher?</p>
            <p className="mt-3 font-serif text-3xl text-ivory md:text-4xl">
              Finde deinen Lieblingstanz in einer Privatstunde.
            </p>
          </div>
          <a href={privateLessonMail} className="btn-gold shrink-0">
            Privatstunde anfragen
          </a>
        </div>
      </div>
    </section>
  );
}
