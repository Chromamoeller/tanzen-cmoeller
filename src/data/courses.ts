// Alle Kursdaten an einem Ort – hier Termine, Preise und Verfügbarkeit pflegen.
import FlyerLineDance from "../assets/FlyerLineDanceJanuar.jpg";

export { FlyerLineDance };

export type Availability = "free" | "few" | "full";

export const availabilityLabel: Record<Availability, string> = {
  free: "Plätze frei",
  few: "Nur noch wenige Plätze",
  full: "Kurs voll",
};

/* ------------------------------------------------------------------ */
/* Paarkurse & Angebote                                                */
/* ------------------------------------------------------------------ */

export interface CourseOffer {
  id: string;
  name: string;
  price: string;
  duration: string;
  /** Termin – erscheint als erster Punkt und in der Anmeldemail. */
  schedule?: string;
  features: string[];
  popular?: boolean;
  availability?: Availability;
  flyer?: string;
}

export interface CourseCategory {
  id: string;
  title: string;
  subtitle: string;
  offers: CourseOffer[];
}

export const courseCategories: CourseCategory[] = [
  {
    id: "weiterfuehrend",
    title: "Weiterführende Kurse",
    subtitle: "Vertiefung für erfahrene Tänzerinnen und Tänzer",
    offers: [
      {
        id: "group",
        name: "Gesellschaftstanz (Chachacha, Tango etc.)",
        price: "170 €",
        duration: "pro Paar · 4x60 Minuten",
        schedule: "Sonntag, 18:00 Uhr",
        features: [
          "Einstieg immer möglich",
          "Mehr Spaß durch gemeinsame Erlebnisse",
          "Motivation durch die Energie der Gruppe",
        ],
        availability: "few",
      },
    ],
  },
  {
    id: "discofox",
    title: "Discofox",
    subtitle: "Der nächste Schritt für Discofox-Tänzer",
    offers: [
      {
        id: "df-stufe-1",
        name: "Discofox Stufe 1",
        price: "170 €",
        duration: "pro Paar · 4x60 Minuten",
        schedule: "16.01. – 06.02.2027, samstags 19:00 Uhr",
        features: [
          "Für Einsteiger ohne Vorkenntnisse",
          "Grundschritt & erste Figuren",
        ],
        availability: "free",
      },
      {
        id: "df-next-level",
        name: "Discofox Stufe 2",
        price: "170 €",
        duration: "pro Paar · 4x60 Minuten",
        schedule: "15.02. – 08.03.2027, montags 20:15 Uhr",
        features: [
          "Für Tänzer mit ersten Discofox-Kenntnissen",
          "Neue Figuren & mehr Variationen",
        ],
        availability: "free",
      },
      {
        id: "df-stufe-2-samstag",
        name: "Discofox Stufe 2",
        price: "170 €",
        duration: "pro Paar · 4x60 Minuten",
        schedule: "20.02. – 13.03.2027, samstags 19:00 Uhr",
        features: [
          "Für Tänzer mit ersten Discofox-Kenntnissen",
          "Neue Figuren & mehr Variationen",
        ],
        availability: "free",
      },
    ],
  },
  {
    id: "sonder",
    title: "Für besondere Anlässe",
    subtitle: "Maßgeschneidert für besondere Anlässe",
    offers: [
      {
        id: "ballfit",
        name: "BallFit – Fürs Tanzparkett",
        price: "69 €",
        duration: "pro Paar · 3x60 Minuten",
        schedule: "03.01. – 17.01.2027, sonntags 19:15 – 20:15 Uhr",
        features: [
          "Fit für den nächsten Ball",
          "Die wichtigsten Gesellschaftstänze auffrischen",
          "Sicher und entspannt auf dem Tanzparkett",
        ],
        availability: "free",
      },
      {
        id: "private",
        name: "Privatstunde",
        price: "100 €",
        duration: "pro Stunde",
        features: [
          "Individuelle Betreuung ganz nach eurem Tempo",
          "Gezielte Korrekturen für schnellen Fortschritt",
          "Flexibilität bei Termin und Inhalt",
          "Fokus auf euren Lieblingstanz",
        ],
        popular: true,
      },
      {
        id: "package",
        name: "Fit für den Hochzeitstanz",
        price: "175 €",
        duration: "2x60 Minuten",
        features: [
          "Sicher auf der Tanzfläche – ohne Lampenfieber",
          "Ein gemeinsamer Moment nur für euch zwei",
          "Perfekt abgestimmt auf euren Lieblingssong",
          "Auch für absolute Tanzanfänger geeignet",
        ],
        popular: true,
      },
      {
        id: "package2",
        name: "Gruppen Hochzeitskurs 2-4 Paare",
        price: "550 €",
        duration: "4x60 Minuten",
        features: [
          "Gemeinsam lachen, üben und wachsen",
          "Choreografie passend zu eurem Stil",
          "Gelassen durch die Hochzeitsvorbereitung",
          "Ideal für Einsteigerpaare",
        ],
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Line Dance                                                          */
/* ------------------------------------------------------------------ */

export interface LineDanceCourse {
  id: string;
  name: string;
  season: string;
  level?: string;
  flyer?: string;
  weekday: string;
  dates: string[];
  time: string;
  duration: string;
  availability: Availability;
  note?: string;
  hint?: string;
  price?: string;
}

export const lineDanceCourses: LineDanceCourse[] = [
  {
    id: "kurs-dienstag",
    flyer: FlyerLineDance,
    weekday: "Dienstag",
    level: "Einsteiger & Wiedereinsteiger",
    name: "Kurs Dienstag",
    season: "Januar 2027",
    dates: ["12.01.2027", "19.01.2027", "26.01.2027", "02.02.2027", "16.02.2027"],
    time: "20:00 – 21:00 Uhr",
    duration: "5x60 Minuten",
    availability: "full",
    hint: "Wichtig: Am 09.02.2027 kann kein Unterricht stattfinden.",
    price: "Kursgebühr: 85 € pro Person",
  },
  {
    id: "kurs-januar",
    weekday: "Mittwoch",
    level: "Fortgeschrittene",
    name: "Kurs Mittwoch",
    season: "Januar 2027",
    dates: ["27.01.2027", "03.02.2027", "17.02.2027", "24.02.2027", "03.03.2027"],
    time: "20:30 – 21:30 Uhr",
    duration: "5x60 Minuten",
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
    dates: ["21.02.2027", "28.02.2027", "07.03.2027", "14.03.2027", "21.03.2027"],
    time: "19:15 – 20:15 Uhr",
    duration: "5x60 Minuten",
    availability: "full",
    price: "Kursgebühr: 85 € pro Person",
  },
  {
    id: "kurs-b",
    weekday: "Sonntag",
    name: "Kurs B",
    season: "April 2027",
    level: "Fortgeschrittene",
    dates: ["04.04.2027", "11.04.2027", "18.04.2027", "25.04.2027", "02.05.2027"],
    time: "19:15 – 20:15 Uhr",
    duration: "5x60 Minuten",
    availability: "full",
    price: "Kursgebühr: 85 € pro Person",
  },
  {
    id: "kurs-c",
    weekday: "Sonntag",
    name: "Kurs C",
    season: "Juni 2027",
    level: "Einsteiger & Wiedereinsteiger",
    dates: ["06.06.2027", "13.06.2027", "20.06.2027", "27.06.2027", "04.07.2027"],
    time: "19:15 – 20:15 Uhr",
    duration: "5x60 Minuten",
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
    dates: ["27.06.2027", "04.07.2027", "11.07.2027", "18.07.2027", "25.07.2027"],
    time: "20:30 – 21:30 Uhr",
    duration: "5x60 Minuten",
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
    dates: ["10.10.2027", "17.10.2027", "24.10.2027", "07.11.2027", "14.11.2027"],
    time: "19:15 – 20:15 Uhr",
    duration: "5x60 Minuten",
    availability: "free",
    price: "Kursgebühr: 85 € pro Person",
    note: "Anmeldung noch nicht freigeschaltet.",
  },
];
