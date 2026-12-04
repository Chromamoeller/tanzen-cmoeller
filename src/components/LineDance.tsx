import { useEffect, useState } from "react";
import { X, ZoomIn, Mail, AlertCircle, Clock, CalendarDays, Phone } from "lucide-react";
import SectionHeading from "./SectionHeading";
import AvailabilityBadge from "./AvailabilityBadge";
import { lineDanceCourses, FlyerLineDance, FlyerDiscofox, LineDanceCourse } from "../data/courses";
import { mailto, PHONES } from "../lib/contact";

const flyers = [
  { src: FlyerLineDance, alt: "Flyer Line Dance Anfängerkurs ab 12.01." },
  { src: FlyerDiscofox, alt: "Flyer Discofox Weiterführender Kurs ab 12.01." },
];

// Abwechselnde Farbtöne für die Kurskarten
const tones = [
  { head: "bg-coral text-white", chip: "bg-coral-soft" },
  { head: "bg-lilac text-white", chip: "bg-lilac-soft" },
  { head: "bg-mint text-white", chip: "bg-mint-soft" },
  { head: "bg-sun text-ink", chip: "bg-sun-soft" },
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

function CourseCard({ course, index }: { course: LineDanceCourse; index: number }) {
  const tone = tones[index % tones.length];
  const full = course.availability === "full";
  const open = !course.note && !full;
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-blob bg-white shadow-soft transition-transform duration-300 hover:-translate-y-1.5`}
    >
      <div className={`px-6 pb-5 pt-6 ${full ? "bg-ink-mute text-white" : tone.head}`}>
        <div className="flex items-center justify-between text-sm font-bold opacity-90">
          <span>{course.season}</span>
          <span>{course.weekday}s</span>
        </div>
        <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight">{course.name}</h3>
        {course.level && <p className="mt-0.5 text-sm font-medium opacity-90">{course.level}</p>}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 font-display text-xl font-bold text-ink">
          <Clock className="h-5 w-5 text-ink-mute" />
          {course.time}
        </p>

        <p className="mt-5 mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-mute">
          <CalendarDays className="h-4 w-4" /> Termine
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {course.dates.map((d) => (
            <li key={d} className={`rounded-full px-3 py-1 text-sm font-bold tabular-nums text-ink ${tone.chip}`}>
              {d.slice(0, 6)}
            </li>
          ))}
        </ul>

        {course.hint && (
          <p className="mt-5 flex gap-2 rounded-2xl bg-sun-soft px-4 py-3 text-sm font-medium leading-snug text-ink">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
            {course.hint.replace("Wichtig: ", "")}
          </p>
        )}

        <div className="mt-auto pt-6">
          <div className="flex items-end justify-between gap-2 border-t border-ink/10 pt-4">
            <span className="whitespace-nowrap text-sm text-ink-soft">{course.duration}</span>
            {course.price && (
              <span className="whitespace-nowrap text-right leading-none">
                <span className="font-display text-2xl font-extrabold text-ink">
                  {course.price.replace("Kursgebühr: ", "").replace(" pro Person", "")}
                </span>
                <span className="block text-xs text-ink-mute">pro Person</span>
              </span>
            )}
          </div>

          <div className="mt-4">
            {course.note ? (
              <p className="rounded-full bg-cream px-4 py-2.5 text-center text-sm font-bold text-ink-soft">
                {course.note}
              </p>
            ) : open ? (
              <div className="flex flex-col gap-3">
                <AvailabilityBadge value={course.availability} />
                <a href={signupHref(course)} className="btn-coral w-full !py-3">
                  <Mail className="h-4 w-4" />
                  Anmelden
                </a>
              </div>
            ) : (
              <AvailabilityBadge value={course.availability} />
            )}
          </div>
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
      <section id="linedance" className="panel relative scroll-mt-24 overflow-hidden bg-coral-soft py-20 md:py-28 mt-4">
        <div className="relative mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                number="04"
                label="Line Dance"
                accent="coral"
                title={
                  <>
                    Kein Partner nötig – <span className="mark [--mark:#FFFFFF]">einfach mittanzen!</span>
                  </>
                }
                intro="Egal ob Anfänger oder mit Tanzerfahrung: Line Dance begeistert Menschen jeden Alters. Freu dich auf gute Musik, abwechslungsreiche Choreografien und eine tolle Gemeinschaft."
              />
            </div>

            <div className="reveal mb-12 flex justify-center gap-4 md:mb-16 lg:col-span-5 lg:justify-end">
              {flyers.map((f, i) => (
                <button
                  key={f.src}
                  type="button"
                  onClick={() => setPreview(f.src)}
                  aria-label={`${f.alt} vergrößern`}
                  className={`group relative w-36 overflow-hidden rounded-2xl border-[5px] border-white shadow-soft transition-transform duration-300 hover:rotate-0 hover:scale-105 md:w-44 ${
                    i === 0 ? "-rotate-6" : "rotate-6 mt-10"
                  }`}
                >
                  <img src={f.src} alt={f.alt} className="w-full" />
                  <span className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-soft">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="reveal grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {lineDanceCourses.map((c, i) => (
              <CourseCard key={c.id} course={c} index={i} />
            ))}

            <div className="flex flex-col justify-between rounded-blob bg-ink p-7 text-white shadow-soft">
              <div>
                <p className="font-hand text-3xl font-bold text-sun">Gut zu wissen</p>
                <p className="mt-3 font-display text-2xl font-extrabold leading-tight">
                  Die Plätze sind begrenzt!
                </p>
                <p className="mt-4 text-[15px] leading-relaxed text-white/75">
                  Melde dich direkt über den Kurs deiner Wahl an. Bei Fragen
                  erreichst du mich auch per Telefon oder WhatsApp.
                </p>
              </div>
              <a href={PHONES[0].href} className="btn-white mt-8 w-full">
                <Phone className="h-4 w-4" />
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 cursor-zoom-out animate-fadeIn"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white text-ink"
            aria-label="Vorschau schließen"
          >
            <X className="h-6 w-6" />
          </button>
          <img
            src={preview}
            alt="Flyer Vorschau"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl cursor-default"
          />
        </div>
      )}
    </>
  );
}
