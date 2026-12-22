import { ArrowDown } from "lucide-react";
import Paar from "../assets/Chris&JennyBearbeitet.jpg";
import { privateLessonMail } from "../lib/contact";

const facts = [
  { value: "15+", label: "Jahre Erfahrung" },
  { value: "300+", label: "Paare begleitet" },
  { value: "10", label: "Tanzstile" },
  { value: "BDT", label: "Zertifizierter Tanzlehrer" },
];

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="relative flex min-h-[100svh] items-end overflow-hidden">
        {/* Vollbild-Foto mit dunklem Verlauf */}
        <img
          src={Paar}
          alt="Christian Möller tanzt mit Partnerin im roten Kleid"
          className="absolute inset-0 h-full w-full object-cover object-[60%_30%] animate-slowZoom lg:left-auto lg:w-[64%] lg:object-[50%_28%] lg:[-webkit-mask-image:linear-gradient(to_right,transparent,black_40%)] lg:[mask-image:linear-gradient(to_right,transparent,black_40%)]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-night/60 lg:bg-night/45" />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-night via-night/60 to-night/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-gradient-to-r from-night/90 via-night/30 to-transparent lg:block"
        />

        <div className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-40 md:px-10 md:pb-24">
          <div className="max-w-3xl">
            <p className="eyebrow reveal">Privater Tanzunterricht in Neuried</p>
            <h1 className="reveal mt-6 font-serif text-[3.4rem] font-normal leading-[0.98] text-ivory [transition-delay:100ms] sm:text-7xl lg:text-[6.5rem]">
              Die Kunst,
              <br />
              <em className="text-gold-light">gemeinsam</em> zu tanzen.
            </h1>
            <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-ivory-soft [transition-delay:200ms] md:text-xl">
              Ich bin Christian Möller, ausgebildeter Tanzlehrer im Berufsverband
              Deutscher Tanzlehrer. Gesellschaftstanz, Discofox und Line Dance –
              mit Ruhe, Stil und ganz in deinem Tempo.
            </p>
            <div className="reveal mt-10 flex flex-wrap gap-4 [transition-delay:300ms]">
              <a href="#kurse" className="btn-gold">
                Kurse entdecken
              </a>
              <a href={privateLessonMail} className="btn-line">
                Privatstunde anfragen
              </a>
            </div>
          </div>

          <a
            href="#linedance"
            className="reveal mt-14 inline-flex items-center gap-4 border-l border-wine-light pl-4 text-sm text-ivory-soft transition-colors [transition-delay:400ms] hover:text-ivory lg:absolute lg:bottom-24 lg:right-10 lg:mt-0"
          >
            <span>
              <span className="eyebrow block !text-wine-light">Neu im Januar</span>
              <span className="font-serif text-xl text-ivory">Line Dance &amp; Discofox ab 12.01.</span>
            </span>
          </a>
        </div>

        <a
          href="#ueber-mich"
          aria-label="Weiter nach unten"
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-gold/70 transition-colors hover:text-gold md:block"
        >
          <ArrowDown className="h-5 w-5" strokeWidth={1.25} />
        </a>
      </div>

      {/* Kennzahlen */}
      <div className="border-y border-gold/15 bg-night-soft">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 md:grid-cols-4 md:px-10">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`py-8 text-center md:py-10 ${i % 2 ? "border-l border-gold/15" : ""} ${
                i === 2 ? "md:border-l" : ""
              } ${i >= 2 ? "border-t border-gold/15 md:border-t-0" : ""}`}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-serif text-4xl text-gold md:text-5xl">{f.value}</dd>
              <dd className="mt-2 text-[11px] uppercase tracking-[0.25em] text-ivory-mute">{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
