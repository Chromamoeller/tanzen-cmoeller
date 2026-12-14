import React from "react";

interface Props {
  numeral: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  align?: "left" | "center";
}

/** Sektionskopf: römische Ziffer, Versal-Label, große Serifen-Headline. */
export default function SectionHeading({ numeral, label, title, intro, align = "left" }: Props) {
  const center = align === "center";
  return (
    <header className={`reveal mb-14 max-w-3xl md:mb-20 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className="font-serif text-base italic normal-case tracking-normal text-gold-light">{numeral}</span>
        <span className="h-px w-10 bg-gold/50" />
        {label}
      </p>
      <h2 className="mt-6 font-serif text-[2.75rem] font-normal leading-[1.05] text-ivory md:text-7xl">
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-lg leading-relaxed text-ivory-soft md:text-xl ${
            center ? "mx-auto max-w-2xl" : "max-w-2xl"
          }`}
        >
          {intro}
        </p>
      )}
    </header>
  );
}
