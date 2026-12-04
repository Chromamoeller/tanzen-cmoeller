import React, { useState } from "react";
import { CalendarDays, Users, Clock, X } from "lucide-react";
import FlyerLineDance from "../assets/FlyerLineDanceJanuar.jpg";
import FlyerDiscofox from "../assets/FlyerDiscofoxJanuar.webp";

type Availability = "free" | "few" | "full";

interface LineDanceCourse {
  id: string;
  name: string;
  season: string;
  level?: string;
  flyer?: string;
  weekday: string;
  icon: React.ReactNode;
  dates: string[];
  time: string;
  duration: string;
  color: string;
  availability: Availability;
  note?: string;
  hint?: string;
  price?: string;
}

const availabilityConfig: Record<
  Availability,
  { label: string; dot: string; text: string; bg: string }
> = {
  free: {
    label: "Plätze frei",
    dot: "bg-green-500",
    text: "text-green-700",
    bg: "bg-green-50 border-green-200",
  },
  few: {
    label: "Nur noch wenige Plätze",
    dot: "bg-yellow-400",
    text: "text-yellow-700",
    bg: "bg-yellow-50 border-yellow-200",
  },
  full: {
    label: "Kurs voll",
    dot: "bg-red-500",
    text: "text-red-700",
    bg: "bg-red-50 border-red-200",
  },
};

export default function LineDance() {
  const [selectedCourse, setSelectedCourse] = useState<string>("kurs-a");
  const [preview, setPreview] = useState<string | null>(null);

  const courses: LineDanceCourse[] = [
    {
      id: "kurs-dienstag",
      flyer: FlyerLineDance,
      weekday: "Dienstag",
      level: "Einsteiger & Wiedereinsteiger",
      name: "Kurs Dienstag",
      season: "Januar 2027",
      icon: <CalendarDays className="w-6 h-6" />,
      dates: [
        "12.01.2027",
        "19.01.2027",
        "26.01.2027",
        "02.02.2027",
        "16.02.2027",
      ],
      time: "20:00 – 21:00 Uhr",
      duration: "5x60 Minuten",
      color: "from-red-600 to-amber-600",
      availability: "free",
      hint: "Wichtig: Am 09.02.2027 kann kein Unterricht stattfinden.",
      price: "Kursgebühr: 85 € pro Person",
    },
    {
      id: "kurs-januar",
      weekday: "Mittwoch",
      level: "Fortgeschrittene",
      name: "Kurs Mittwoch",
      season: "Januar 2027",
      icon: <Clock className="w-6 h-6" />,
      dates: [
        "27.01.2027",
        "03.02.2027",
        "17.02.2027",
        "24.02.2027",
        "03.03.2027",
      ],
      time: "20:30 – 21:30 Uhr",
      duration: "5x60 Minuten",
      color: "from-amber-600 to-red-600",
      availability: "free",
      hint: "Wichtig: Am 10.02.2027 findet aufgrund der Faschingsferien kein Unterricht statt.",
      price: "Kursgebühr: 85 € pro Person",
    },
    {
      id: "kurs-a",
      weekday: "Sonntag",
      name: "Kurs A",
      season: "Februar 2027",
      level: "Einsteiger & Wiedereinsteiger",
      icon: <CalendarDays className="w-6 h-6" />,
      dates: [
        "21.02.2027",
        "28.02.2027",
        "07.03.2027",
        "14.03.2027",
        "21.03.2027",
      ],
      time: "19:15 – 20:15 Uhr",
      duration: "5x60 Minuten",
      color: "from-amber-500 to-orange-500",
      availability: "full",
      price: "Kursgebühr: 85 € pro Person",
    },
    {
      id: "kurs-b",
      weekday: "Sonntag",
      name: "Kurs B",
      season: "April 2027",
      level: "Fortgeschrittene",
      icon: <Users className="w-6 h-6" />,
      dates: [
        "04.04.2027",
        "11.04.2027",
        "18.04.2027",
        "25.04.2027",
        "02.05.2027",
      ],
      time: "19:15 – 20:15 Uhr",
      duration: "5x60 Minuten",
      color: "from-orange-500 to-red-500",
      availability: "full",
      price: "Kursgebühr: 85 € pro Person",
    },
    {
      id: "kurs-c",
      weekday: "Sonntag",
      name: "Kurs C",
      season: "Juni 2027",
      level: "Einsteiger & Wiedereinsteiger",
      icon: <CalendarDays className="w-6 h-6" />,
      dates: [
        "06.06.2027",
        "13.06.2027",
        "20.06.2027",
        "27.06.2027",
        "04.07.2027",
      ],
      time: "19:15 – 20:15 Uhr",
      duration: "5x60 Minuten",
      color: "from-yellow-600 to-amber-600",
      availability: "free",
      price: "Kursgebühr: 85 € pro Person",
      note: "Anmeldung noch nicht freigeschaltet.",
    },
    {
      id: "kurs-d",
      weekday: "Sonntag",
      name: "Kurs D",
      season: "Juni / Juli 2027",
      level: "Fortgeschrittene",
      icon: <Clock className="w-6 h-6" />,
      dates: [
        "27.06.2027",
        "04.07.2027",
        "11.07.2027",
        "18.07.2027",
        "25.07.2027",
      ],
      time: "20:30 – 21:30 Uhr",
      duration: "5x60 Minuten",
      color: "from-red-600 to-orange-700",
      availability: "free",
      price: "Kursgebühr: 85 € pro Person",
      note: "Anmeldung noch nicht freigeschaltet.",
    },
    {
      id: "kurs-e",
      weekday: "Sonntag",
      name: "Kurs E",
      season: "Oktober 2027",
      level: "Einsteiger & Wiedereinsteiger",
      icon: <Users className="w-6 h-6" />,
      dates: [
        "10.10.2027",
        "17.10.2027",
        "24.10.2027",
        "07.11.2027",
        "14.11.2027",
      ],
      time: "19:15 – 20:15 Uhr",
      duration: "5x60 Minuten",
      color: "from-orange-600 to-red-700",
      availability: "free",
      price: "Kursgebühr: 85 € pro Person",
      note: "Anmeldung noch nicht freigeschaltet.",
    },
  ];

  const chosen = courses.find((c) => c.id === selectedCourse) ?? courses[0];
  const courseLabel = `${chosen.name} (${chosen.season}, ${chosen.time})`;
  const mailSubject = `Anmeldung Line Dance ${courseLabel}`;
  const mailBody = [
    "Hallo,",
    "",
    `ich möchte mich für folgenden Line-Dance-Kurs anmelden: ${courseLabel}`,
    `Termine: ${chosen.dates.join(", ")}`,
    "",
    "Name:",
    "",
  ].join("\r\n");
  const mailHref = `mailto:tanzen.cmoeller@gmx.de?subject=${encodeURIComponent(
    mailSubject,
  )}&body=${encodeURIComponent(mailBody)}`;

  return (
    <>
      <section
        id="linedance"
        className="font-rye py-20 bg-gradient-to-br from-amber-50 to-orange-100 overflow-hidden scroll-mt-8"
      >
        <div className="max-w-[1600px] mx-auto px-6 flex gap-8 items-start">
          <img
            src={FlyerLineDance}
            alt="Flyer Line Dance Anfängerkurs ab 12.01."
            onClick={() => setPreview(FlyerLineDance)}
            className="hidden xl:block w-60 flex-shrink-0 rounded-2xl shadow-xl sticky top-8 cursor-pointer transition-transform duration-300 hover:scale-105"
          />

          <div className="flex-1 min-w-0">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
                Entdecke die Freude am
                <span className="bg-gradient-to-r from-orange-600 to-red-700 bg-clip-text text-transparent block">
                  Line Dance
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Egal ob Anfänger oder mit Tanzerfahrung – Line Dance begeistert
                Menschen jeden Alters. Freu dich auf gute Musik,
                abwechslungsreiche Choreografien und eine tolle Gemeinschaft.
                Einen Tanzpartner brauchst du nicht – nur Lust auf Bewegung!
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className={`group relative cursor-pointer transition-all duration-300 w-full md:w-[calc(33.333%-1rem)] ${
                    selectedCourse === course.id
                      ? "scale-105"
                      : "hover:scale-105"
                  }`}
                  onClick={() => setSelectedCourse(course.id)}
                >
                  <div
                    className={`relative bg-white rounded-2xl shadow-xl border-2 overflow-hidden ${
                      selectedCourse === course.id
                        ? "border-orange-200 ring-4 ring-orange-100"
                        : "border-gray-100"
                    }`}
                  >
                    <div
                      className={`bg-gradient-to-r ${course.color} p-4 text-white`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="bg-white/20 rounded-full p-2 [&>svg]:w-5 [&>svg]:h-5">
                          {course.icon}
                        </div>
                        <div className="flex items-center gap-2">
                          {course.flyer && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setPreview(course.flyer ?? null);
                              }}
                              className="xl:hidden px-3 py-1 rounded-full text-sm font-medium bg-white/20 hover:bg-white/30 transition-colors"
                            >
                              Flyer
                            </button>
                          )}
                          <span className="px-3 py-1 rounded-full text-sm font-medium bg-white/20">
                            {course.season}
                          </span>
                        </div>
                      </div>

                      <h3 className="text-lg font-bold mb-1">
                        {course.name} · {course.time}
                      </h3>
                      <div className="text-white/80 text-sm">
                        {course.weekday}s
                        {course.level ? ` · ${course.level}` : ""}
                      </div>
                    </div>

                    <div className="p-4">
                      <h4 className="font-semibold text-gray-800 mb-2 text-center">
                        Termine
                      </h4>
                      <ul className="space-y-1 mb-4">
                        {course.dates.map((date, index) => (
                          <li
                            key={index}
                            className="text-gray-800 text-lg font-semibold text-center leading-snug"
                          >
                            {date}
                          </li>
                        ))}
                      </ul>

                      {course.hint && (
                        <p className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs font-semibold text-amber-800">
                          {course.hint}
                        </p>
                      )}

                      <div className="border-t border-gray-100 pt-3 space-y-2">
                        <div className="flex items-center justify-center gap-3">
                          <Clock className="w-5 h-5 text-orange-500 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">
                            {course.duration}
                          </span>
                        </div>
                        {course.price && (
                          <div className="text-center text-base font-bold text-gray-800">
                            {course.price}
                          </div>
                        )}
                        {course.note ? (
                          <div className="flex items-center justify-center rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-center text-sm font-semibold text-gray-600">
                            {course.note}
                          </div>
                        ) : (
                          <div
                            className={`flex items-center justify-center gap-2 rounded-full border px-4 py-2 ${
                              availabilityConfig[course.availability].bg
                            }`}
                          >
                            <span
                              className={`w-3 h-3 rounded-full flex-shrink-0 ${
                                availabilityConfig[course.availability].dot
                              }`}
                            />
                            <span
                              className={`text-sm font-semibold ${
                                availabilityConfig[course.availability].text
                              }`}
                            >
                              {availabilityConfig[course.availability].label}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <p className="text-lg text-gray-600 mb-6">
                Interesse an einem der Line-Dance-Kurse? Melde dich einfach –
                die Plätze sind begrenzt.
              </p>
              <p className="text-base font-semibold text-gray-800 mb-6">
                Ausgewählter Kurs: {courseLabel}
              </p>
              <a href={mailHref}>
                <button className="px-8 py-3 bg-gradient-to-r from-orange-600 to-red-700 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-200">
                  Hier klicken um dich anzumelden.
                </button>
              </a>
            </div>
          </div>

          <img
            src={FlyerDiscofox}
            alt="Flyer Discofox Weiterführender Kurs ab 12.01."
            onClick={() => setPreview(FlyerDiscofox)}
            className="hidden xl:block w-60 flex-shrink-0 rounded-2xl shadow-xl sticky top-8 cursor-pointer transition-transform duration-300 hover:scale-105"
          />
        </div>
      </section>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 cursor-zoom-out animate-fadeIn"
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            onClick={() => setPreview(null)}
            className="absolute top-4 right-4 text-white/80 hover:text-white transition-colors"
            aria-label="Vorschau schließen"
          >
            <X className="w-10 h-10" />
          </button>
          <img
            src={preview}
            alt="Flyer Vorschau"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain cursor-default"
          />
        </div>
      )}
    </>
  );
}
