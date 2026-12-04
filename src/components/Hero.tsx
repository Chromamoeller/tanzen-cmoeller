import { ArrowRight, Heart, Music, Users } from "lucide-react";
import Paar from "../assets/Chris&JennyBearbeitet.jpg";
import Solo from "../assets/SoloPose.jpg";
import Squiggle from "./Squiggle";
import { privateLessonMail } from "../lib/contact";

const chips = [
  { icon: Users, text: "300+ glückliche Paare", cls: "bg-sun-soft text-ink" },
  { icon: Music, text: "10 Tanzstile", cls: "bg-lilac-soft text-ink" },
  { icon: Heart, text: "Zertifiziert im BDT", cls: "bg-mint-soft text-ink" },
];

const ticker = [
  "Walzer",
  "Tango",
  "Chachacha",
  "Discofox",
  "Line Dance",
  "Hochzeitstanz",
  "Privatstunden",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 md:pt-36">
      {/* Farbtupfer im Hintergrund */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-sun/40 blur-3xl" />
        <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-coral-bright/25 blur-3xl" />
        <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-lilac-bright/25 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-5 pb-20 md:px-8 lg:grid-cols-2 lg:gap-10 lg:pb-28">
        {/* Text */}
        <div className="reveal">
          <p className="font-hand text-3xl font-bold text-coral -rotate-2 mb-4">
            Hallo, schön dass du da bist!
          </p>

          <h1 className="font-display text-[3.3rem] font-extrabold leading-[0.98] tracking-tight text-ink sm:text-7xl lg:text-[5.2rem]">
            Komm, wir{" "}
            <span className="relative inline-block text-coral">
              tanzen!
              <Squiggle className="absolute -bottom-3 left-0 h-4 w-full text-sun" />
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-soft md:text-xl">
            Ich bin Christian Möller, ausgebildeter Tanzlehrer im Berufsverband
            Deutscher Tanzlehrer. In Neuried bringe ich dir Gesellschaftstanz,
            Discofox und Line Dance bei – entspannt, mit viel Spaß und ganz in
            deinem Tempo.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#kurse" className="btn-coral">
              Kurse ansehen
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href={privateLessonMail} className="btn-white">
              Privatstunde anfragen
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2.5">
            {chips.map(({ icon: Icon, text, cls }) => (
              <li
                key={text}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${cls}`}
              >
                <Icon className="h-4 w-4" />
                {text}
              </li>
            ))}
          </ul>
        </div>

        {/* Foto-Collage */}
        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none [transition-delay:120ms]">
          <div className="relative ml-auto w-[82%] rotate-2 overflow-hidden rounded-blob border-[6px] border-white shadow-soft">
            <img
              src={Paar}
              alt="Christian Möller tanzt mit Partnerin im roten Kleid"
              className="aspect-[4/5] w-full object-cover object-[50%_30%]"
            />
          </div>

          <div className="absolute -left-2 bottom-6 w-[42%] -rotate-6 overflow-hidden rounded-[1.75rem] border-[6px] border-white shadow-soft animate-float">
            <img
              src={Solo}
              alt="Christian Möller tanzt solo mit Hut bei bunter Discobeleuchtung"
              className="aspect-[3/4] w-full object-cover"
            />
          </div>

          {/* Neu-Sticker */}
          <a
            href="#linedance"
            className="absolute -top-5 left-2 md:left-6 flex h-28 w-28 md:h-32 md:w-32 rotate-[-10deg] flex-col items-center justify-center rounded-full bg-sun text-center text-ink shadow-soft transition-transform hover:rotate-0 hover:scale-105"
          >
            <span className="font-hand text-2xl font-bold leading-none">Neu!</span>
            <span className="mt-1 px-3 text-xs font-bold leading-tight">
              Line Dance &amp; Discofox ab 12.01.
            </span>
          </a>

          {/* Rotierender Kreis-Sticker */}
          <div className="absolute -right-2 bottom-[-1.5rem] md:right-[-1rem] h-24 w-24 md:h-28 md:w-28">
            <svg viewBox="0 0 100 100" className="h-full w-full animate-spinSlow" aria-hidden="true">
              <defs>
                <path id="circle" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
              </defs>
              <circle cx="50" cy="50" r="49" fill="#7A5AF0" />
              <text fontSize="11.5" fontWeight="700" letterSpacing="2.2" fill="#fff">
                <textPath href="#circle">TANZEN · LACHEN · LERNEN · </textPath>
              </text>
            </svg>
            <Heart className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 fill-white text-white" />
          </div>
        </div>
      </div>

      {/* Laufband */}
      <div className="relative -mx-8 -rotate-1 bg-coral py-4 shadow-soft" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...ticker, ...ticker, ...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center font-display text-2xl font-extrabold text-white md:text-3xl">
              <span className="px-6">{t}</span>
              <span className="text-sun">✺</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
