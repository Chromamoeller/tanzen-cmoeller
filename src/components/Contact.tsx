import { Facebook, Instagram, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import Squiggle from "./Squiggle";
import { ADDRESS, CONTACT_EMAIL, PHONES, SOCIALS, mailto } from "../lib/contact";

const generalMail = mailto("Anfrage Tanzunterricht", ["Hallo,", "", ""]);

export default function Contact() {
  return (
    <footer id="kontakt" className="scroll-mt-24 px-2 pb-4 pt-4 md:px-4">
      <div className="relative overflow-hidden rounded-blob bg-ink px-5 py-20 text-white md:px-8 md:py-28 lg:rounded-[3rem]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-coral-bright/30 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-10 h-80 w-80 rounded-full bg-lilac-bright/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <header className="reveal mx-auto mb-14 max-w-3xl text-center">
            <span className="mb-6 inline-flex items-center gap-2.5 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-bold">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sun text-xs text-ink">05</span>
              Kontakt
            </span>
            <h2 className="font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-7xl">
              Lass uns{" "}
              <span className="relative inline-block text-sun">
                tanzen!
                <Squiggle className="absolute -bottom-3 left-0 h-4 w-full text-coral-bright" />
              </span>
            </h2>
            <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-white/75">
              Fragen zu Kursen, Lust auf eine Privatstunde oder euer
              Hochzeitstanz? Schreib mir eine Mail oder eine WhatsApp – ich melde
              mich persönlich bei dir.
            </p>
          </header>

          <div className="reveal grid grid-cols-1 gap-4 md:grid-cols-3">
            <a href={generalMail} className="group rounded-blob bg-coral p-7 transition-transform duration-300 hover:-translate-y-1.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <Mail className="h-6 w-6" />
              </span>
              <p className="mt-6 text-sm font-bold text-white/80">E-Mail schreiben</p>
              <p className="mt-1 flex items-center gap-1.5 break-all font-display text-xl font-bold">
                {CONTACT_EMAIL}
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </p>
            </a>

            <div className="rounded-blob bg-sun p-7 text-ink">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/50">
                <Phone className="h-6 w-6" />
              </span>
              <p className="mt-6 text-sm font-bold text-ink/70">Anrufen oder WhatsApp</p>
              <ul className="mt-1 space-y-0.5">
                {PHONES.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="font-display text-xl font-bold underline-offset-4 hover:underline">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noreferrer"
              className="group rounded-blob bg-lilac p-7 transition-transform duration-300 hover:-translate-y-1.5"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20">
                <MapPin className="h-6 w-6" />
              </span>
              <p className="mt-6 text-sm font-bold text-white/80">Hier tanzen wir</p>
              <p className="mt-1 font-display text-xl font-bold">
                Eichenstraße 11
                <br />
                82061 Neuried
              </p>
            </a>
          </div>

          <div className="mt-16 flex flex-col items-center gap-6 border-t border-white/15 pt-10 md:flex-row md:justify-between">
            <div className="flex items-center gap-3">
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-coral-bright"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SOCIALS.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-lilac-bright"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <span className="ml-2 font-hand text-2xl font-bold text-sun">Folg mir!</span>
            </div>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/60">
              <span>&copy; {new Date().getFullYear()} Tanzen Christian Möller</span>
              <a href="#impressum" className="hover:text-white underline-offset-4 hover:underline">
                Impressum
              </a>
              <a href="#datenschutz" className="hover:text-white underline-offset-4 hover:underline">
                Datenschutz
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
