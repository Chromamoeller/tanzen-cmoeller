import { ArrowDownRight, ArrowRight } from "lucide-react";
import Bild from "../assets/Chris&JennyBearbeitet.jpg";
import { privateLessonMail } from "../lib/contact";

const facts = [
  { value: "300+", label: "Paare begleitet" },
  { value: "10", label: "Tanzstile" },
  { value: "BDT", label: "zertifizierter Tanzlehrer" },
];

const ticker = [
  "Walzer",
  "Tango",
  "Chachacha",
  "Discofox",
  "Line Dance",
  "Hochzeitstanz",
  "Standard",
  "Latein",
];

export default function Hero() {
  return (
    <section id="top" className="grain relative overflow-hidden bg-paper pt-28 md:pt-32">
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 pb-20 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-28">
        {/* Text */}
        <div className="lg:col-span-7 reveal">
          <a
            href="#linedance"
            className="group mb-10 inline-flex items-center gap-3 rounded-full border border-wine/25 bg-paper py-1.5 pl-1.5 pr-4 text-sm text-ink-soft transition-colors hover:border-wine"
          >
            <span className="rounded-full bg-wine px-2.5 py-0.5 text-xs font-semibold text-paper">
              Neu
            </span>
            Line Dance &amp; Discofox ab 12. Januar
            <ArrowRight className="h-4 w-4 text-wine transition-transform group-hover:translate-x-0.5" />
          </a>

          <h1 className="font-display text-[3.4rem] leading-[0.95] font-light tracking-tight text-ink sm:text-7xl xl:text-[6.5rem]">
            Tanzen lernen,
            <br />
            <span className="italic font-normal text-wine">ganz bei dir.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl">
            Privater Tanzunterricht in Neuried bei Christian Möller –
            ausgebildeter Tanzlehrer im Berufsverband Deutscher Tanzlehrer.
            Gesellschaftstanz, Discofox, Line Dance und euer Hochzeitstanz, in
            eurem Tempo.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#kurse" className="btn-wine">
              Kurse entdecken
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a href={privateLessonMail} className="btn-ghost text-ink">
              Privatstunde anfragen
            </a>
          </div>

          <dl className="mt-16 grid max-w-xl grid-cols-3 border-t border-ink/15 pt-6">
            {facts.map((f) => (
              <div key={f.label} className="pr-4">
                <dt className="font-display text-3xl md:text-4xl font-light text-ink">
                  {f.value}
                </dt>
                <dd className="mt-1 text-xs md:text-sm leading-snug text-ink-mute">
                  {f.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Bild im Bogen */}
        <div className="relative lg:col-span-5 reveal [transition-delay:150ms]">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-3 rounded-t-full border border-wine/30" />
            <div className="relative h-full overflow-hidden rounded-t-full bg-sand">
              <img
                src={Bild}
                alt="Christian Möller tanzt mit Partnerin im roten Kleid"
                className="h-full w-full object-cover object-[50%_35%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-wine-night/35 via-transparent to-transparent" />
            </div>
            <p className="absolute -bottom-6 -left-4 md:-left-10 max-w-[13rem] rounded-sm bg-ink px-5 py-4 font-display text-lg italic leading-snug text-paper shadow-xl">
              „Jeder hat seinen eigenen Rhythmus.“
            </p>
          </div>
        </div>
      </div>

      {/* Laufband */}
      <div className="relative border-y border-ink/10 bg-paper py-5 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span
              key={i}
              className="flex items-center font-display text-2xl md:text-3xl font-light italic text-ink/70"
            >
              <span className="px-8">{t}</span>
              <span className="text-gold text-base not-italic">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
