import { useState } from "react";
import { Plus, Minus, ArrowRight } from "lucide-react";
import WalzPic from "../assets/KIBilder/Walzer.png";
import TangoPic from "../assets/KIBilder/Tango.png";
import SalsaPic from "../assets/KIBilder/Chachacha.png";
import FoxPic from "../assets/KIBilder/Discofox.png";
import SectionHeading from "./SectionHeading";
import { privateLessonMail } from "../lib/contact";

interface DanceStyle {
  id: string;
  name: string;
  family: string;
  description: string;
  image: string;
  characteristics: string[];
  benefits: string[];
}

const danceStyles: DanceStyle[] = [
  {
    id: "waltz",
    name: "Walzer",
    family: "Standard · 3/4-Takt",
    description:
      "Der eleganteste und grundlegendste aller Standardtänze – perfekt für Hochzeiten und festliche Anlässe.",
    image: WalzPic,
    characteristics: [
      "Sanft und fließend",
      "3/4-Takt",
      "Technik des Hebens und Senkens",
      "Romantisch und anmutig",
    ],
    benefits: [
      "Verbessert die Körperhaltung",
      "Stärkt das Selbstvertrauen",
      "Perfekt für Hochzeiten",
      "Fördert die Koordination",
    ],
  },
  {
    id: "tango",
    name: "Tango",
    family: "Standard · Leidenschaft",
    description:
      "Leidenschaftlich und dramatisch – der Tango ist ein Tanz der Verbindung und intensiven Ausdruckskraft.",
    image: TangoPic,
    characteristics: [
      "Präzise Bewegungen",
      "Enge Tanzhaltung",
      "Dramatische Pausen",
      "Intensive Verbindung",
    ],
    benefits: [
      "Fördert Vertrauen",
      "Verbessert die Konzentration",
      "Stärkt das musikalische Empfinden",
      "Entwickelt Kraft",
    ],
  },
  {
    id: "chachacha",
    name: "Chachacha",
    family: "Latein · Lebensfreude",
    description:
      "Ein energiegeladener lateinamerikanischer Tanz, der Freude, Rhythmus und lebendige Kultur auf die Tanzfläche bringt.",
    image: SalsaPic,
    characteristics: [
      "Schnelle Fußarbeit",
      "Hüftbewegungen",
      "Drehungen mit dem Partner",
      "Rhythmisch und unterhaltsam",
    ],
    benefits: [
      "Tolles Cardiotraining",
      "Hebt die Stimmung",
      "Geselliges Tanzen",
      "Verbessert das Rhythmusgefühl",
    ],
  },
  {
    id: "discofox",
    name: "Discofox",
    family: "Partytanz · Zeitlos",
    description:
      "Aufregend und klassisch – der Discofox ist ideal für geselliges Tanzen und besondere Anlässe.",
    image: FoxPic,
    characteristics: [
      "Peppig und befreiend",
      "Leicht zu lernen",
      "Vielseitig zur Musik einsetzbar",
    ],
    benefits: [
      "Einfach zu verstehen und zu lernen",
      "Großartig für Partys",
      "Fördert soziale Interaktion",
      "Zeitlos",
    ],
  },
];

function Details({ style }: { style: DanceStyle }) {
  return (
    <div className="grid grid-cols-2 gap-6 text-sm">
      <div>
        <p className="eyebrow mb-3 text-[10px] text-ink-mute">Merkmale</p>
        <ul className="space-y-1.5 text-ink-soft">
          {style.characteristics.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
      <div>
        <p className="eyebrow mb-3 text-[10px] text-ink-mute">Was es dir schenkt</p>
        <ul className="space-y-1.5 text-ink-soft">
          {style.benefits.map((b) => (
            <li key={b}>{b}</li>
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
    <section id="taenze" className="scroll-mt-16 bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          number="01"
          label="Die Tänze"
          title={
            <>
              Finde den Tanz,
              <br />
              <span className="italic text-wine">der zu dir passt.</span>
            </>
          }
          intro="Jeder Tanzstil hat seine eigene Schönheit und Wirkung. Vier von den zehn Tänzen, die ich unterrichte – wähle einen aus und lerne ihn kennen."
        />

        {/* Desktop: Liste links, Bühne rechts */}
        <div className="hidden lg:grid grid-cols-12 gap-12 reveal">
          <ol className="col-span-6 border-t border-ink/15">
            {danceStyles.map((s, i) => {
              const isActive = i === active;
              return (
                <li key={s.id} className="border-b border-ink/15">
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="group flex w-full items-baseline gap-6 py-7 text-left"
                  >
                    <span
                      className={`font-display text-sm italic transition-colors ${
                        isActive ? "text-wine" : "text-ink-mute"
                      }`}
                    >
                      0{i + 1}
                    </span>
                    <span
                      className={`font-display text-5xl xl:text-6xl font-light tracking-tight transition-all duration-500 ${
                        isActive
                          ? "text-ink translate-x-2 italic"
                          : "text-ink/35 group-hover:text-ink/70"
                      }`}
                    >
                      {s.name}
                    </span>
                    <span
                      className={`ml-auto eyebrow text-[10px] transition-opacity duration-500 ${
                        isActive ? "opacity-100 text-wine" : "opacity-0"
                      }`}
                    >
                      {s.family}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div className="col-span-6">
            <div className="relative aspect-[4/3] overflow-hidden bg-sand">
              {danceStyles.map((s, i) => (
                <img
                  key={s.id}
                  src={s.image}
                  alt={`Illustration ${s.name}`}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                    i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"
                  }`}
                />
              ))}
            </div>
            <div key={current.id} className="mt-8 animate-fadeIn">
              <p className="mb-8 font-display text-2xl font-light leading-snug text-ink">
                {current.description}
              </p>
              <Details style={current} />
            </div>
          </div>
        </div>

        {/* Mobil: Akkordeon */}
        <ol className="lg:hidden border-t border-ink/15 reveal">
          {danceStyles.map((s, i) => {
            const isActive = i === active;
            return (
              <li key={s.id} className="border-b border-ink/15">
                <button
                  type="button"
                  onClick={() => setActive(isActive ? -1 : i)}
                  aria-expanded={isActive}
                  className="flex w-full items-baseline gap-4 py-5 text-left"
                >
                  <span className="font-display text-sm italic text-wine">0{i + 1}</span>
                  <span className="font-display text-4xl font-light tracking-tight text-ink">
                    {s.name}
                  </span>
                  <span className="ml-auto self-center text-ink-mute">
                    {isActive ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
                {isActive && (
                  <div className="pb-8 animate-fadeIn">
                    <img
                      src={s.image}
                      alt={`Illustration ${s.name}`}
                      className="mb-6 aspect-[4/3] w-full object-cover"
                    />
                    <p className="eyebrow mb-3 text-[10px] text-wine">{s.family}</p>
                    <p className="mb-6 font-display text-xl font-light leading-snug">
                      {s.description}
                    </p>
                    <Details style={s} />
                  </div>
                )}
              </li>
            );
          })}
        </ol>

        <div className="reveal mt-20 flex flex-col items-start gap-6 border-l-2 border-wine pl-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-xl font-display text-2xl font-light leading-snug">
            Nicht sicher, welcher Tanz zu dir passt?{" "}
            <span className="italic text-wine">Finde es in einer Privatstunde heraus.</span>
          </p>
          <a href={privateLessonMail} className="btn-ghost text-ink shrink-0">
            Privatstunde anfragen
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
