import { ArrowUpRight, Mail, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import { courseCategories, CourseCategory, CourseOffer } from "../data/courses";
import { registrationMail } from "../lib/contact";

const categoryStyle: Record<string, { label: string; tint: string; price: string }> = {
  weiterfuehrend: { label: "bg-lilac text-white", tint: "bg-lilac-soft", price: "text-lilac" },
  discofox: { label: "bg-coral text-white", tint: "bg-coral-soft", price: "text-coral" },
  sonder: { label: "bg-sun text-ink", tint: "bg-sun-soft", price: "text-ink" },
};
const styleFor = (id: string) => categoryStyle[id] ?? categoryStyle.sonder;

function CategoryLabel({ category }: { category: CourseCategory }) {
  return (
    <div className="mb-6 flex flex-col items-start gap-2">
      <span className={`rounded-full px-4 py-1.5 font-display text-lg font-extrabold ${styleFor(category.id).label}`}>
        {category.title}
      </span>
      <span className="text-ink-soft">{category.subtitle}</span>
    </div>
  );
}

function OfferCard({ offer, categoryId }: { offer: CourseOffer; categoryId: string }) {
  const st = styleFor(categoryId);
  const hasMeta = Boolean(offer.availability || offer.flyer);
  return (
    <article className="relative flex flex-1 flex-col rounded-blob bg-white p-7 shadow-soft transition-transform duration-300 hover:-translate-y-1.5">
      {offer.popular && (
        <span className="absolute -top-3 right-6 inline-flex rotate-3 items-center gap-1 rounded-full bg-sun px-3 py-1 text-xs font-extrabold text-ink shadow-soft">
          <Star className="h-3.5 w-3.5 fill-ink" />
          Beliebt
        </span>
      )}

      <h3 className="font-display text-2xl font-extrabold leading-tight text-ink">{offer.name}</h3>

      <div className={`mt-5 rounded-3xl px-5 py-4 ${st.tint}`}>
        <span className={`font-display text-5xl font-extrabold tracking-tight ${st.price}`}>{offer.price}</span>
        <span className="ml-2 text-sm font-medium text-ink-soft">{offer.duration}</span>
      </div>

      <ul className="mt-6 mb-6 space-y-2.5 text-[15px] text-ink-soft">
        {offer.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint-soft text-xs font-bold text-mint">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      {hasMeta && (
        <div className="mt-auto mb-5 flex flex-wrap items-center justify-between gap-3">
          {offer.availability && <AvailabilityBadge value={offer.availability} />}
          {offer.flyer && (
            <a
              href={offer.flyer}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-bold text-ink underline decoration-2 decoration-coral-bright underline-offset-4"
            >
              Flyer ansehen
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
        </div>
      )}

      <a href={registrationMail(offer.name)} className={`btn-coral w-full ${hasMeta ? "" : "mt-auto"}`}>
        <Mail className="h-4 w-4" />
        {offer.id === "private" ? "Termin anfragen" : "Jetzt anmelden"}
      </a>
    </article>
  );
}

export default function Pricing() {
  const singles = courseCategories.filter((c) => c.offers.length === 1);
  const multis = courseCategories.filter((c) => c.offers.length > 1);

  return (
    <section id="kurse" className="panel scroll-mt-24 bg-mint-soft py-20 md:py-28 mt-4">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading
          number="03"
          label="Kurse & Preise"
          accent="mint"
          align="center"
          title={
            <>
              Such dir <span className="mark [--mark:#FFFFFF]">dein Format</span> aus
            </>
          }
          intro="Vom Gruppenkurs bis zur ganz persönlichen Privatstunde – wähle, was zu eurem Zeitplan, Budget und euren Zielen passt."
        />

        <div className="space-y-14">
          {/* Kategorien mit nur einem Angebot stehen nebeneinander */}
          <div className="grid grid-cols-1 gap-x-5 gap-y-14 md:grid-cols-2">
            {singles.map((category) => (
              <div key={category.id} className="reveal flex flex-col">
                <CategoryLabel category={category} />
                <OfferCard offer={category.offers[0]} categoryId={category.id} />
              </div>
            ))}
          </div>

          {multis.map((category) => (
            <div key={category.id} className="reveal">
              <CategoryLabel category={category} />
              <div className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${category.offers.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                {category.offers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} categoryId={category.id} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
