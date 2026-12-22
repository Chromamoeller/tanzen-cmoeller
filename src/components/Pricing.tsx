import { ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import { courseCategories, CourseOffer } from "../data/courses";
import { registrationMail } from "../lib/contact";

/** Ein Angebot als Zeile auf der „Karte“: Name – Punktlinie – Preis. */
function OfferRow({ offer }: { offer: CourseOffer }) {
  const points = offer.schedule ? [offer.schedule, ...offer.features] : offer.features;
  // Termin mitgeben, damit gleichnamige Kurse in der Mail unterscheidbar sind.
  const mailLabel = offer.schedule ? `${offer.name} (${offer.schedule})` : offer.name;
  return (
    <article className="group border-b border-gold/15 py-8 last:border-b-0 md:py-10">
      <div className="flex items-baseline gap-4">
        <h4 className="font-serif text-2xl leading-tight text-ivory md:text-3xl">
          {offer.name}
          {offer.popular && (
            <span className="ml-3 align-middle text-[10px] uppercase tracking-[0.25em] text-wine-light">Empfehlung</span>
          )}
        </h4>
        <span aria-hidden="true" className="hidden flex-1 border-b border-dotted border-gold/40 sm:block" />
        <span className="ml-auto whitespace-nowrap font-serif text-3xl text-gold md:text-4xl">{offer.price}</span>
      </div>
      <p className="mt-1 text-right text-[11px] uppercase tracking-[0.2em] text-ivory-mute sm:text-left">{offer.duration}</p>

      <ul className="mt-5 grid grid-cols-1 gap-x-10 gap-y-2 text-[15px] text-ivory-soft sm:grid-cols-2">
        {points.map((f) => (
          <li key={f} className="flex gap-3">
            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-gold/60" />
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href={registrationMail(mailLabel)}
          className="inline-flex items-center gap-2 border-b border-gold pb-1 text-[12px] uppercase tracking-[0.24em] text-gold transition-colors hover:border-ivory hover:text-ivory"
        >
          {offer.id === "private" ? "Termin anfragen" : "Jetzt anmelden"}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        {offer.availability && <AvailabilityBadge value={offer.availability} />}
        {offer.flyer && (
          <a
            href={offer.flyer}
            target="_blank"
            rel="noreferrer"
            className="text-[12px] uppercase tracking-[0.2em] text-ivory-mute underline-offset-4 hover:text-ivory hover:underline"
          >
            Flyer ansehen
          </a>
        )}
      </div>
    </article>
  );
}

export default function Pricing() {
  return (
    <section id="kurse" className="scroll-mt-20 py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <SectionHeading
          label="Kurse & Preise"
          align="center"
          title={
            <>
              Such dir <em className="text-gold-light">dein Format</em> aus
            </>
          }
          intro="Vom Gruppenkurs bis zur ganz persönlichen Privatstunde – wähle, was zu eurem Zeitplan, Budget und euren Zielen passt."
        />

        <div className="reveal relative border border-gold/30 px-5 py-6 md:px-14 md:py-10">
          <div aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-gold/10" />
          {courseCategories.map((category, i) => (
            <div key={category.id} className={i > 0 ? "mt-10 md:mt-14" : ""}>
              <header className="flex flex-col items-center pt-6 text-center">
                <h3 className="font-serif text-4xl text-ivory md:text-5xl">{category.title}</h3>
                <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-ivory-mute">{category.subtitle}</p>
                <span className="hairline mt-6 w-40" />
              </header>
              <div>
                {category.offers.map((offer) => (
                  <OfferRow key={offer.id} offer={offer} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
