import { ArrowUpRight, Mail } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import { courseCategories } from "../data/courses";
import { registrationMail } from "../lib/contact";

export default function Pricing() {
  return (
    <section id="kurse" className="scroll-mt-16 bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          number="03"
          label="Kurse & Preise"
          title={
            <>
              Gemeinsame Momente,
              <br />
              <span className="italic text-wine">die bleiben.</span>
            </>
          }
          intro="Wähle das Format, das zu eurem Zeitplan, Budget und euren Zielen passt – vom Gruppenkurs bis zur ganz persönlichen Privatstunde."
        />

        <div className="space-y-20 md:space-y-28">
          {courseCategories.map((category, ci) => {
            const wide = category.offers.length >= 3;
            return (
            <div
              key={category.id}
              className="reveal grid grid-cols-1 gap-8 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:gap-12"
            >
              <div className={wide ? "lg:col-span-12" : "lg:col-span-4"}>
                <p className="font-display text-sm italic text-wine">
                  {String.fromCharCode(97 + ci)}.
                </p>
                <h3 className="mt-2 font-display text-3xl md:text-4xl font-light tracking-tight text-ink">
                  {category.title}
                </h3>
                <p className="mt-3 text-ink-soft">{category.subtitle}</p>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  wide
                    ? "lg:col-span-12 md:grid-cols-2 lg:grid-cols-3"
                    : category.offers.length > 1
                      ? "lg:col-span-8 md:grid-cols-2"
                      : "lg:col-span-8 max-w-2xl"
                }`}
              >
                {category.offers.map((offer) => (
                  <article
                    key={offer.id}
                    className={`group relative flex flex-col bg-white/60 p-8 ring-1 ring-ink/10 transition-all duration-500 hover:bg-white hover:ring-wine/30 hover:shadow-[0_30px_60px_-30px_rgba(74,17,26,0.35)] ${
                      category.offers.length === 1 ? "md:p-10" : ""
                    }`}
                  >
                    {offer.popular && (
                      <span className="absolute right-6 top-0 -translate-y-1/2 bg-wine px-3 py-1 eyebrow text-[10px] text-paper">
                        Beliebt
                      </span>
                    )}

                    <h4 className="font-display text-2xl font-normal leading-snug text-ink">
                      {offer.name}
                    </h4>

                    <div className="mt-5 flex items-baseline gap-3 border-b border-ink/10 pb-6">
                      <span className="font-display text-5xl font-light text-wine">
                        {offer.price}
                      </span>
                      <span className="text-sm text-ink-mute">{offer.duration}</span>
                    </div>

                    <ul className="mt-6 mb-8 space-y-3 text-[15px] text-ink-soft">
                      {offer.features.map((f) => (
                        <li key={f} className="flex gap-3">
                          <span className="mt-2.5 h-px w-4 shrink-0 bg-gold" />
                          {f}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-4">
                      {offer.availability ? (
                        <AvailabilityBadge value={offer.availability} />
                      ) : (
                        <span />
                      )}
                      {offer.flyer && (
                        <a
                          href={offer.flyer}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-wine underline-offset-4 hover:underline"
                        >
                          Flyer ansehen
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <a
                      href={registrationMail(offer.name)}
                      className="btn-wine mt-6 w-full"
                    >
                      <Mail className="h-4 w-4" />
                      {offer.id === "private" ? "Termin anfragen" : "Jetzt anmelden"}
                    </a>
                  </article>
                ))}
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
