import React from "react";

const dotColor = {
  coral: "bg-coral-bright",
  sun: "bg-sun",
  mint: "bg-mint-bright",
  lilac: "bg-lilac-bright",
};

interface Props {
  number: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  accent?: keyof typeof dotColor;
  align?: "left" | "center";
}

/** Sektionskopf: Sticker mit Nummer, große freundliche Headline, kurzer Einleitungstext. */
export default function SectionHeading({
  number,
  label,
  title,
  intro,
  accent = "coral",
  align = "left",
}: Props) {
  const center = align === "center";
  return (
    <header className={`reveal mb-12 md:mb-16 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-sm font-bold text-ink shadow-soft">
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full text-xs text-ink ${dotColor[accent]}`}
        >
          {number}
        </span>
        {label}
      </span>
      <h2 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-ink md:text-6xl">
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 text-lg leading-relaxed text-ink-soft md:text-xl ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>
          {intro}
        </p>
      )}
    </header>
  );
}
