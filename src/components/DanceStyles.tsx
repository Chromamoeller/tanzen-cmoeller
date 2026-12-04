import { useState } from "react";
import { ChevronDown, ArrowRight } from "lucide-react";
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
  tint: string;
  tagCls: string;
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
    tint: "bg-lilac-soft",
    tagCls: "bg-lilac text-white",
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
    tint: "bg-coral-soft",
    tagCls: "bg-coral text-white",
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
    tint: "bg-sun-soft",
    tagCls: "bg-sun text-ink",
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
    tint: "bg-mint-soft",
    tagCls: "bg-mint text-white",
    description:
      "Aufregend und klassisch – der Discofox ist ideal für geselliges Tanzen und besondere Anlässe.",
    image: FoxPic,
    characteristics: ["Peppig und befreiend", "Leicht zu lernen", "Vielseitig zur Musik einsetzbar"],
    benefits: ["Einfach zu verstehen und zu lernen", "Großartig für Partys", "Fördert soziale Interaktion", "Zeitlos"],
  },
];

function DanceCard({ s, index }: { s: DanceStyle; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-blob bg-white p-3 shadow-soft transition-transform duration-300 hover:-translate-y-2 ${
        index % 2 ? "lg:mt-10 hover:rotate-1" : "hover:-rotate-1"
      }`}
    >
      <div className={`relative overflow-hidden rounded-[2rem] ${s.tint}`}>
        <img
          src={s.image}
          alt={`Illustration ${s.name}`}
          className="aspect-square w-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-110"
        />
        <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${s.tagCls}`}>
          {s.tag}
        </span>
      </div>
      <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
        <h3 className="font-display text-3xl font-extrabold tracking-tight text-ink">{s.name}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.description}</p>

        {open && (
          <div className="mt-5 space-y-4 animate-fadeIn">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-mute">Merkmale</p>
              <ul className="flex flex-wrap gap-1.5">
                {s.characteristics.map((c) => (
                  <li key={c} className={`rounded-full px-3 py-1 text-sm font-medium ${s.tint}`}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-ink-mute">Was es dir bringt</p>
              <ul className="space-y-1 text-sm text-ink-soft">
                {s.benefits.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-auto pt-5 inline-flex items-center gap-1.5 self-start text-sm font-bold text-ink underline decoration-2 underline-offset-4 decoration-sun hover:decoration-coral"
        >
          {open ? "Weniger anzeigen" : "Mehr erfahren"}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
    </article>
  );
}

export default function DanceStyles() {
  return (
    <section id="taenze" className="panel scroll-mt-24 bg-sun-soft py-20 md:py-28 mt-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="01"
          label="Die Tänze"
          accent="sun"
          align="center"
          title={
            <>
              Welcher Tanz <span className="mark [--mark:#FFFFFF]">passt zu dir?</span>
            </>
          }
          intro="Jeder Tanz hat seinen eigenen Charakter. Hier sind vier von den zehn Tänzen, die ich unterrichte – klick dich rein und lerne sie kennen."
        />

        <div className="reveal grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {danceStyles.map((s, i) => (
            <DanceCard key={s.id} s={s} index={i} />
          ))}
        </div>

        <div className="reveal mt-16 flex flex-col items-center gap-5 rounded-blob bg-white p-8 text-center shadow-soft md:flex-row md:justify-between md:p-10 md:text-left">
          <div>
            <p className="font-hand text-2xl font-bold text-coral">Noch unsicher?</p>
            <p className="font-display text-2xl font-bold text-ink md:text-3xl">
              Finde deinen Lieblingstanz in einer Privatstunde.
            </p>
          </div>
          <a href={privateLessonMail} className="btn-coral shrink-0">
            Privatstunde anfragen
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
