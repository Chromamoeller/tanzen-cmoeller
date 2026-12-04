import { Award, Globe, Sparkles, ArrowRight } from "lucide-react";
import MyPic from "../assets/Chris.jpg";
import SectionHeading from "./SectionHeading";
import { privateLessonMail } from "../lib/contact";

const pillars = [
  {
    icon: Award,
    title: "Ausgebildet",
    cls: "bg-sun-soft",
    iconCls: "bg-sun text-ink",
    lines: [
      "Erste Tanzerfahrung mit 15 Jahren",
      "DTSA-Abzeichen in Bronze, Silber und Gold",
      "Abgeschlossene Ausbildung im Berufsverband Deutscher Tanzlehrer",
    ],
  },
  {
    icon: Globe,
    title: "Zweisprachig",
    cls: "bg-mint-soft",
    iconCls: "bg-mint text-white",
    lines: ["Unterricht auf Deutsch und Englisch", "Technik, die man versteht – Körpersprache inklusive"],
  },
  {
    icon: Sparkles,
    title: "Schwerpunkte",
    cls: "bg-coral-soft",
    iconCls: "bg-coral text-white",
    lines: ["Standard und Latein", "Vorbereitung auf den Hochzeitstanz", "Anfängerfreundlich und motivierend"],
  },
];

export default function Instructor() {
  return (
    <section id="ueber-mich" className="panel scroll-mt-24 bg-lilac-soft py-20 md:py-28 mt-4">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Foto */}
          <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[45%_55%_50%_50%/55%_45%_55%_45%] bg-lilac-bright" />
            <img
              src={MyPic}
              alt="Porträt von Tanzlehrer Christian Möller mit Hut, lächelnd"
              className="relative aspect-square w-full rounded-[45%_55%_50%_50%/55%_45%_55%_45%] border-[6px] border-white object-cover shadow-soft"
            />
            <p className="absolute -top-6 right-0 md:-right-4 rotate-6 font-hand text-3xl font-bold text-lilac">
              Das bin ich!
              <svg viewBox="0 0 60 40" className="ml-6 h-8 w-12 text-lilac" fill="none" aria-hidden="true">
                <path d="M50 4C40 20 25 30 6 34m0 0 10-10M6 34l12 3" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
          </div>

          {/* Text */}
          <div className="lg:col-span-7">
            <SectionHeading
              number="02"
              label="Über mich"
              accent="lilac"
              title={
                <>
                  Tanzen ist meine <span className="mark [--mark:#FFFFFF]">Leidenschaft.</span>
                </>
              }
            />
            <div className="reveal space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>
                Seit über 15 Jahren gebe ich sie mit Herzblut weiter. In jeder
                Stunde bringe ich mein Fachwissen und echte Freude daran mit,
                Menschen auf ihrem ganz eigenen Weg zu begleiten – egal, wo sie
                gerade stehen.
              </p>
              <p>
                Mir ist wichtig, dass du dich bei mir wohlfühlst und dich in
                deinem eigenen Tempo entfalten kannst. Das Vertrauen in die
                eigenen Fähigkeiten – und die Freude am Tanzen, die bleibt –
                möchte ich dir mit auf den Weg geben.
              </p>
            </div>

            {/* Sprechblase */}
            <figure className="reveal relative mt-10 rounded-blob rounded-bl-md bg-white p-7 shadow-soft">
              <span className="absolute -top-5 left-6 font-display text-7xl font-extrabold leading-none text-lilac-bright">“</span>
              <blockquote className="font-display text-xl font-bold leading-snug text-ink md:text-2xl">
                Jeder Schüler hat seinen eigenen Rhythmus. Meine Aufgabe ist es,
                dir mit Geduld, Ermutigung und Technik dabei zu helfen, jede
                Herausforderung zu meistern.
              </blockquote>
              <figcaption className="mt-3 font-hand text-2xl font-bold text-lilac">
                – meine Tanz-Philosophie
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="reveal mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map(({ icon: Icon, title, cls, iconCls, lines }) => (
            <div key={title} className="rounded-blob bg-white p-7 shadow-soft">
              <span className={`mb-5 flex h-12 w-12 items-center justify-center rounded-2xl ${iconCls}`}>
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mb-3 font-display text-2xl font-extrabold text-ink">{title}</h3>
              <ul className="space-y-2">
                {lines.map((l) => (
                  <li key={l} className={`rounded-2xl px-4 py-2 text-[15px] text-ink-soft ${cls}`}>
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a href={privateLessonMail} className="btn-ink">
            Lern mich in einer Privatstunde kennen
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
