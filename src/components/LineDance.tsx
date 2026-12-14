import { useEffect, useState } from "react";
import { X, ZoomIn, ArrowUpRight } from "lucide-react";
import Solo from "../assets/SoloPose.jpg";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import { lineDanceCourses, FlyerLineDance, FlyerDiscofox, LineDanceCourse } from "../data/courses";
import { mailto, PHONES } from "../lib/contact";

const flyers = [
  { src: FlyerLineDance, alt: "Flyer Line Dance Anfängerkurs ab 12.01." },
  { src: FlyerDiscofox, alt: "Flyer Discofox Weiterführender Kurs ab 12.01." },
];

function signupHref(c: LineDanceCourse) {
  const label = `${c.name} (${c.season}, ${c.time})`;
  return mailto(`Anmeldung Line Dance ${label}`, [
    "Hallo,",
    "",
    `ich möchte mich für folgenden Line-Dance-Kurs anmelden: ${label}`,
    `Termine: ${c.dates.join(", ")}`,
    "",
    "Name:",
    "",
  ]);
}

/** Eine Zeile im Kursplan. */
function CourseRow({ course }: { course: LineDanceCourse }) {
  const full = course.availability === "full";
  const open = !course.note && !full;
  const price = course.price?.replace("Kursgebühr: ", "").replace(" pro Person", "");
  return (
    <li
      className={`grid grid-cols-1 gap-5 border-b border-gold/15 py-8 md:grid-cols-12 md:items-start md:gap-6 ${
        full ? "opacity-55" : ""
      }`}
    >
      <div className="md:col-span-3">
        <p className="eyebrow">{course.season}</p>
        <h3 className="mt-2 font-serif text-3xl text-ivory">{course.name}</h3>
        {course.level && <p className="mt-1 text-sm text-ivory-mute">{course.level}</p>}
      </div>

      <div className="md:col-span-2">
        <p className="font-serif text-xl text-ivory">{course.weekday}s</p>
        <p className="text-sm tabular-nums text-ivory-soft">{course.time}</p>
      </div>

      <div className="md:col-span-4">
        <p className="text-sm tabular-nums leading-relaxed text-ivory-soft">
          {course.dates.map((d) => d.slice(0, 6)).join("  ·  ")}
        </p>
        {course.hint && <p className="mt-2 text-sm italic text-gold-light/80">{course.hint.replace("Wichtig: ", "")}</p>}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:justify-start md:text-right">
        {price && (
          <p className="leading-none">
            <span className="font-serif text-3xl text-gold">{price}</span>
            <span className="ml-2 text-[11px] uppercase tracking-[0.2em] text-ivory-mute md:ml-0 md:mt-1 md:block">
              pro Person · {course.duration}
            </span>
          </p>
        )}
        {course.note ? (
          <p className="text-[11px] uppercase tracking-[0.2em] text-ivory-mute">{course.note}</p>
        ) : open ? (
          <div className="flex flex-col items-start gap-3 md:items-end">
            <AvailabilityBadge value={course.availability} />
            <a
              href={signupHref(course)}
              className="inline-flex items-center gap-2 border-b border-gold pb-1 text-[12px] uppercase tracking-[0.24em] text-gold transition-colors hover:border-ivory hover:text-ivory"
            >
              Anmelden
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        ) : (
          <AvailabilityBadge value={course.availability} />
        )}
      </div>
    </li>
  );
}

export default function LineDance() {
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <>
      <section
        id="linedance"
        className="relative scroll-mt-20 overflow-hidden border-t border-gold/15 bg-gradient-to-b from-wine-deep via-night-soft to-night py-24 md:py-36"
      >
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="grid grid-cols-1 items-end gap-14 lg:grid-cols-12 lg:gap-20">
            {/* Foto */}
            <div className="reveal relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
              <div className="frame">
                <img
                  src={Solo}
                  alt="Christian Möller tanzt solo mit Hut bei bunter Discobeleuchtung"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <p className="mt-4 font-serif text-base italic text-ivory-mute">Kein Partner nötig – nur Musik und Lust auf Bewegung.</p>
            </div>

            <div className="lg:col-span-7">
              <SectionHeading
                numeral="IV"
                label="Line Dance"
                title={
                  <>
                    Kein Partner nötig – <em className="text-gold-light">einfach mittanzen.</em>
                  </>
                }
                intro="Egal ob Anfänger oder mit Tanzerfahrung: Line Dance begeistert Menschen jeden Alters. Freu dich auf gute Musik, abwechslungsreiche Choreografien und eine tolle Gemeinschaft."
              />

              <div className="reveal flex flex-wrap items-end gap-6">
                {flyers.map((f) => (
                  <button
                    key={f.src}
                    type="button"
                    onClick={() => setPreview(f.src)}
                    aria-label={`${f.alt} vergrößern`}
                    className="group relative w-32 border border-gold/40 p-2 transition-colors hover:border-gold md:w-40"
                  >
                    <img src={f.src} alt={f.alt} className="w-full" />
                    <span className="absolute inset-2 flex items-center justify-center bg-night/60 opacity-0 transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-5 w-5 text-gold" strokeWidth={1.25} />
                    </span>
                  </button>
                ))}
                <p className="max-w-[12rem] text-sm italic text-ivory-mute">Die aktuellen Flyer – zum Vergrößern antippen.</p>
              </div>
            </div>
          </div>

          {/* Kursplan */}
          <div className="reveal mt-24">
            <div className="flex flex-col gap-4 border-b border-gold/30 pb-5 md:flex-row md:items-end md:justify-between">
              <h3 className="font-serif text-4xl text-ivory">Kursplan 2027</h3>
              <p className="text-sm text-ivory-soft">
                Die Plätze sind begrenzt. Fragen? Ruf an oder schreib per WhatsApp:{" "}
                <a href={PHONES[0].href} className="text-gold underline-offset-4 hover:underline">
                  {PHONES[0].label}
                </a>
              </p>
            </div>
            <ul>
              {lineDanceCourses.map((c) => (
                <CourseRow key={c.id} course={c} />
              ))}
            </ul>
          </div>
        </div>
      </section>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Flyer-Vorschau"
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-night/95 p-4 animate-fadeIn"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full border border-gold/50 text-gold transition-colors hover:bg-gold hover:text-night"
            aria-label="Vorschau schließen"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
          <img
            src={preview}
            alt="Flyer Vorschau"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] cursor-default object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
