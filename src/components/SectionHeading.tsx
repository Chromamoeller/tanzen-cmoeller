import React from "react";

interface Props {
  number: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
}

/** Einheitlicher Sektionskopf: Nummer · Rubrik, große Serifen-Headline, kurzer Einleitungstext. */
export default function SectionHeading({
  number,
  label,
  title,
  intro,
  tone = "light",
  align = "left",
}: Props) {
  const dark = tone === "dark";
  return (
    <header
      className={`reveal mb-14 md:mb-20 ${
        align === "center" ? "text-center mx-auto" : ""
      } max-w-3xl`}
    >
      <div
        className={`eyebrow mb-6 flex items-center gap-4 ${
          align === "center" ? "justify-center" : ""
        } ${dark ? "text-gold-light" : "text-wine"}`}
      >
        <span className="font-display text-sm normal-case tracking-normal italic">
          {number}
        </span>
        <span className={`h-px w-10 ${dark ? "bg-gold-light/60" : "bg-wine/40"}`} />
        <span>{label}</span>
      </div>
      <h2
        className={`font-display text-4xl md:text-6xl font-light leading-[1.05] tracking-tight ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-lg leading-relaxed ${
            dark ? "text-paper/70" : "text-ink-soft"
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
