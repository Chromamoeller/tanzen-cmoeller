import MyPic from "../assets/ChrisSW.jpg";
import SectionHeading from "./SectionHeading";
import { privateLessonMail } from "../lib/contact";
import { ArrowRight } from "lucide-react";

const pillars = [
  {
    title: "Ausbildung",
    lines: [
      "Erste Tanzerfahrung mit 15 Jahren",
      "DTSA-Abzeichen in Bronze, Silber und Gold",
      "Abgeschlossene Ausbildung im Berufsverband Deutscher Tanzlehrer",
    ],
  },
  {
    title: "Sprache",
    lines: [
      "Unterricht auf Deutsch und Englisch",
      "Technik, die man versteht – Körpersprache inklusive",
    ],
  },
  {
    title: "Schwerpunkte",
    lines: [
      "Standard und Latein",
      "Vorbereitung auf den Hochzeitstanz",
      "Anfängerfreundlich und motivierend",
    ],
  },
];

export default function Instructor() {
  return (
    <section id="ueber-mich" className="scroll-mt-16 bg-sand py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Portrait */}
          <div className="lg:col-span-5 reveal">
            <div className="lg:sticky lg:top-28">
              <div className="relative">
                <img
                  src={MyPic}
                  alt="Porträt von Tanzlehrer Christian Möller mit Hut"
                  className="relative z-10 aspect-[4/5] w-full object-cover grayscale"
                />
                <div className="absolute -bottom-5 -right-5 hidden h-full w-full border border-wine/40 md:block -z-0 pointer-events-none" />
              </div>
              <p className="mt-6 eyebrow text-[10px] text-ink-mute">
                Christian Möller · Tanzlehrer BDT · Neuried
              </p>
            </div>
          </div>

          {/* Text */}
          <div className="lg:col-span-7">
            <SectionHeading
              number="02"
              label="Über mich"
              title={
                <>
                  Tanzen ist für mich
                  <br />
                  <span className="italic text-wine">kein Beruf, sondern Herzblut.</span>
                </>
              }
            />

            <div className="reveal space-y-6 text-lg leading-relaxed text-ink-soft">
              <p>
                <span className="float-left mr-3 mt-1 font-display text-7xl leading-[0.8] text-wine">
                  S
                </span>
                eit über 15 Jahren gebe ich meine Leidenschaft weiter. In jeder
                Stunde bringe ich mein Fachwissen und echte Freude daran mit,
                Menschen auf ihrem ganz eigenen Weg zu begleiten – unabhängig
                davon, wo sie gerade stehen.
              </p>
              <p>
                Mir ist wichtig, dass du dich bei mir wohlfühlst und den Raum
                bekommst, dich in deinem eigenen Tempo zu entfalten. Genau dieses
                Vertrauen in die eigenen Fähigkeiten – und die Freude am Tanzen,
                die bleibt – möchte ich dir mit auf den Weg geben.
              </p>
            </div>

            <blockquote className="reveal my-16 border-y border-ink/15 py-10">
              <p className="font-display text-3xl md:text-4xl font-light italic leading-snug text-ink">
                „Jeder Schüler hat seinen eigenen Rhythmus. Meine Aufgabe ist es,
                dir mit Geduld, Ermutigung und Technik dabei zu helfen, jede
                Herausforderung zu meistern.“
              </p>
              <footer className="mt-6 eyebrow text-[10px] text-wine">
                Meine Tanz-Philosophie
              </footer>
            </blockquote>

            <div className="reveal grid grid-cols-1 gap-10 sm:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title}>
                  <h3 className="mb-4 font-display text-xl italic text-ink">{p.title}</h3>
                  <ul className="space-y-2 text-sm leading-relaxed text-ink-soft">
                    {p.lines.map((l) => (
                      <li key={l} className="border-t border-ink/10 pt-2">
                        {l}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <a href={privateLessonMail} className="reveal btn-wine mt-14">
              Lerne mich in einer Privatstunde kennen
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
