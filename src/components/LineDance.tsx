import { useEffect, useState } from "react";
import { X, Maximize2, Mail, AlertCircle } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import {
  lineDanceCourses,
  FlyerLineDance,
  FlyerDiscofox,
  LineDanceCourse,
} from "../data/courses";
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

function CourseCard({ course }: { course: LineDanceCourse }) {
  const open = !course.note && course.availability !== "full";
  return (
    <article
      className={`flex flex-col border border-paper/15 bg-paper/[0.03] p-7 transition-colors duration-500 hover:border-gold/60 hover:bg-paper/[0.06] ${
        course.availability === "full" ? "opacity-70" : ""
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="eyebrow text-[10px] text-gold-light">{course.season}</span>
        <span className="text-xs text-paper/50">{course.weekday}s</span>
      </div>

      <h3 className="mt-5 font-display text-3xl font-light text-paper">{course.name}</h3>
      {course.level && <p className="mt-1 text-sm text-paper/60">{course.level}</p>}

      <p className="mt-6 font-display text-2xl italic text-gold-light">{course.time}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {course.dates.map((d) => (
          <li
            key={d}
            className="border border-paper/15 px-2.5 py-1 text-sm tabular-nums text-paper/85"
          >
            {d.slice(0, 6)}
          </li>
        ))}
      </ul>

      {course.hint && (
        <p className="mt-5 flex gap-2 text-sm leading-snug text-gold-light">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          {course.hint}
        </p>
      )}

      <div className="mt-auto pt-7">
        <div className="flex items-baseline justify-between border-t border-paper/15 pt-5 text-sm text-paper/70">
          <span>{course.duration}</span>
          {course.price && (
            <span className="font-medium text-paper">
              {course.price.replace("Kursgebühr: ", "")}
            </span>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          {course.note ? (
            <span className="text-sm text-paper/60">{course.note}</span>
          ) : (
            <AvailabilityBadge value={course.availability} tone="dark" />
          )}
          {open && (
            <a href={signupHref(course)} className="btn-light !px-5 !py-2.5">
              <Mail className="h-4 w-4" />
              Anmelden
            </a>
          )}
        </div>
      </div>
    </article>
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
        className="relative scroll-mt-16 overflow-hidden bg-wine-night py-24 text-paper md:py-36"
      >
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-wine/40 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                number="04"
                label="Line Dance"
                tone="dark"
                title={
                  <>
                    Kein Partner nötig.
                    <br />
                    <span className="italic text-gold-light">Nur Lust auf Bewegung.</span>
                  </>
                }
                intro="Egal ob Anfänger oder mit Tanzerfahrung – Line Dance begeistert Menschen jeden Alters. Freu dich auf gute Musik, abwechslungsreiche Choreografien und eine tolle Gemeinschaft."
              />
            </div>

            <div className="reveal lg:col-span-5 mb-14 md:mb-20 flex justify-start gap-5 lg:justify-end">
              {flyers.map((f, i) => (
                <button
                  key={f.src}
                  type="button"
                  onClick={() => setPreview(f.src)}
                  className={`group relative w-36 md:w-44 shadow-2xl transition-transform duration-500 hover:rotate-0 hover:-translate-y-2 ${
                    i === 0 ? "-rotate-3" : "rotate-3 mt-8"
                  }`}
                  aria-label={`${f.alt} vergrößern`}
                >
                  <img src={f.src} alt={f.alt} className="w-full" />
                  <span className="absolute inset-0 flex items-center justify-center bg-wine-night/0 opacity-0 transition-all group-hover:bg-wine-night/40 group-hover:opacity-100">
                    <Maximize2 className="h-6 w-6" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="reveal grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {lineDanceCourses.map((c) => (
              <CourseCard key={c.id} course={c} />
            ))}

            <div className="flex flex-col justify-between bg-gold-light p-7 text-wine-night">
              <div>
                <span className="eyebrow text-[10px]">Gut zu wissen</span>
                <p className="mt-5 font-display text-3xl font-light leading-tight">
                  Die Plätze sind <span className="italic">begrenzt.</span>
                </p>
                <p className="mt-4 text-sm leading-relaxed text-wine-night/80">
                  Melde dich direkt über den Kurs deiner Wahl an. Bei Fragen
                  erreichst du mich auch per Telefon oder WhatsApp.
                </p>
              </div>
              <a
                href={PHONES[0].href}
                className="mt-8 font-display text-2xl underline decoration-wine-night/30 underline-offset-4 hover:decoration-wine-night"
              >
                {PHONES[0].label}
              </a>
            </div>
          </div>
        </div>
      </section>

      {preview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Flyer-Vorschau"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 cursor-zoom-out animate-fadeIn"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute right-4 top-4 text-paper/80 transition-colors hover:text-paper"
            aria-label="Vorschau schließen"
          >
            <X className="h-9 w-9" />
          </button>
          <img
            src={preview}
            alt="Flyer Vorschau"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] object-contain shadow-2xl cursor-default"
          />
        </div>
      )}
    </>
  );
}
