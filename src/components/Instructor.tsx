import MyPic from "../assets/Chris.jpg";
import SectionHeading from "./SectionHeading";
import { privateLessonMail } from "../lib/contact";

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
    title: "Sprachen",
    lines: ["Unterricht auf Deutsch und Englisch", "Technik, die man versteht – Körpersprache inklusive"],
  },
  {
    title: "Schwerpunkte",
    lines: ["Standard und Latein", "Vorbereitung auf den Hochzeitstanz", "Anfängerfreundlich und motivierend"],
  },
];

export default function Instructor() {
  return (
    <section id="ueber-mich" className="scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
          {/* Porträt im Bogenfenster */}
          <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -inset-4 rounded-t-full border border-gold/40 md:-inset-5"
            />
            <img
              src={MyPic}
              alt="Porträt von Tanzlehrer Christian Möller mit Hut, lächelnd"
              className="relative aspect-[4/5] w-full rounded-t-full object-cover grayscale-[35%]"
            />
            <p className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap bg-night px-5 font-serif text-lg italic text-gold-light">
              Christian Möller
            </p>
          </div>

          <div className="lg:col-span-7">
            <SectionHeading
              numeral="I"
              label="Über mich"
              title={
                <>
                  Tanzen ist meine <em className="text-gold-light">Leidenschaft.</em>
                </>
              }
            />
            <div className="reveal space-y-5 text-lg leading-relaxed text-ivory-soft">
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

            <figure className="reveal mt-12 border-l border-gold pl-8">
              <blockquote className="font-serif text-2xl italic leading-snug text-ivory md:text-3xl">
                „Jeder Schüler hat seinen eigenen Rhythmus. Meine Aufgabe ist es,
                dir mit Geduld, Ermutigung und Technik dabei zu helfen, jede
                Herausforderung zu meistern.“
              </blockquote>
              <figcaption className="eyebrow mt-5">Meine Tanz-Philosophie</figcaption>
            </figure>
          </div>
        </div>

        <div className="reveal mt-24 grid grid-cols-1 border-t border-gold/20 md:grid-cols-3">
          {pillars.map(({ title, lines }, i) => (
            <div
              key={title}
              className={`py-10 md:px-10 md:py-12 ${i > 0 ? "border-t border-gold/20 md:border-l md:border-t-0" : "md:pl-0"}`}
            >
              <p className="font-serif text-lg italic text-gold">{["i.", "ii.", "iii."][i]}</p>
              <h3 className="mt-2 font-serif text-3xl text-ivory">{title}</h3>
              <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ivory-soft">
                {lines.map((l) => (
                  <li key={l} className="flex gap-3">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/60" />
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a href={privateLessonMail} className="btn-line">
            Lern mich in einer Privatstunde kennen
          </a>
        </div>
      </div>
    </section>
  );
}
