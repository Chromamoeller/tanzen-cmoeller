import { Facebook, Instagram } from "lucide-react";
import { ADDRESS, CONTACT_EMAIL, PHONES, SOCIALS, mailto } from "../lib/contact";

const generalMail = mailto("Anfrage Tanzunterricht", ["Hallo,", "", ""]);

export default function Contact() {
  return (
    <footer id="kontakt" className="scroll-mt-20 border-t border-gold/15 bg-night">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-24 md:px-10 md:pt-36">
        <header className="reveal mx-auto max-w-3xl text-center">
          <p className="eyebrow flex items-center justify-center gap-4">
            <span className="font-serif text-base italic normal-case tracking-normal text-gold-light">V</span>
            <span className="h-px w-10 bg-gold/50" />
            Kontakt
          </p>
          <h2 className="mt-6 font-serif text-6xl leading-[1] text-ivory md:text-8xl">
            Darf ich <em className="text-gold-light">bitten?</em>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ivory-soft">
            Fragen zu Kursen, Lust auf eine Privatstunde oder euer Hochzeitstanz?
            Schreib mir eine Mail oder eine WhatsApp – ich melde mich persönlich
            bei dir.
          </p>
          <a href={generalMail} className="btn-gold mt-10">
            Nachricht schreiben
          </a>
        </header>

        <div className="reveal mt-24 grid grid-cols-1 border-y border-gold/20 text-center md:grid-cols-3">
          <div className="py-10 md:px-8">
            <p className="eyebrow">E-Mail</p>
            <a href={generalMail} className="mt-3 block break-all font-serif text-2xl text-ivory transition-colors hover:text-gold">
              {CONTACT_EMAIL}
            </a>
          </div>
          <div className="border-t border-gold/20 py-10 md:border-l md:border-t-0 md:px-8">
            <p className="eyebrow">Telefon &amp; WhatsApp</p>
            <ul className="mt-3 space-y-1">
              {PHONES.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="font-serif text-2xl text-ivory transition-colors hover:text-gold">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="border-t border-gold/20 py-10 md:border-l md:border-t-0 md:px-8">
            <p className="eyebrow">Hier tanzen wir</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 block font-serif text-2xl text-ivory transition-colors hover:text-gold"
            >
              Eichenstraße 11
              <br />
              82061 Neuried
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <div className="flex items-center gap-3">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-night"
            >
              <Instagram className="h-4 w-4" strokeWidth={1.5} />
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-night"
            >
              <Facebook className="h-4 w-4" strokeWidth={1.5} />
            </a>
          </div>

          <p className="font-serif text-2xl italic text-ivory-mute">Christian Möller · Tanzlehrer</p>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-ivory-mute">
            <span>&copy; {new Date().getFullYear()}</span>
            <a href="#impressum" className="transition-colors hover:text-ivory">
              Impressum
            </a>
            <a href="#datenschutz" className="transition-colors hover:text-ivory">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
