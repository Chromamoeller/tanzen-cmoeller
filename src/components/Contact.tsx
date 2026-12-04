import { Facebook, Instagram, MapPin, Phone, Mail, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { ADDRESS, CONTACT_EMAIL, PHONES, SOCIALS, mailto } from "../lib/contact";

const generalMail = mailto("Anfrage Tanzunterricht", ["Hallo,", "", ""]);

export default function Contact() {
  return (
    <footer id="kontakt" className="grain relative scroll-mt-16 bg-sand pt-24 md:pt-36">
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading
          number="05"
          label="Kontakt"
          title={
            <>
              Lass uns
              <span className="italic text-wine"> tanzen.</span>
            </>
          }
          intro="Fragen zu Kursen, Wunsch nach einer Privatstunde oder euer Hochzeitstanz? Schreib mir eine Mail oder eine WhatsApp – ich melde mich persönlich."
        />

        <div className="reveal grid grid-cols-1 gap-px bg-ink/15 md:grid-cols-3">
          <a
            href={generalMail}
            className="group bg-sand p-8 md:p-10 transition-colors hover:bg-paper"
          >
            <Mail className="h-5 w-5 text-wine" />
            <p className="mt-8 eyebrow text-[10px] text-ink-mute">E-Mail</p>
            <p className="mt-2 flex items-center gap-2 font-display text-xl md:text-2xl break-all text-ink">
              {CONTACT_EMAIL}
              <ArrowUpRight className="h-5 w-5 shrink-0 text-wine transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
          </a>

          <div className="bg-sand p-8 md:p-10">
            <Phone className="h-5 w-5 text-wine" />
            <p className="mt-8 eyebrow text-[10px] text-ink-mute">Telefon &amp; WhatsApp</p>
            <ul className="mt-2 space-y-1">
              {PHONES.map((p) => (
                <li key={p.href}>
                  <a
                    href={p.href}
                    className="font-display text-xl md:text-2xl text-ink underline-offset-4 decoration-wine/40 hover:underline"
                  >
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-sand p-8 md:p-10">
            <MapPin className="h-5 w-5 text-wine" />
            <p className="mt-8 eyebrow text-[10px] text-ink-mute">Studio</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block font-display text-xl md:text-2xl text-ink underline-offset-4 decoration-wine/40 hover:underline"
            >
              Eichenstraße 11
              <br />
              82061 Neuried
            </a>
          </div>
        </div>

        <div className="mt-24 flex flex-col gap-8 border-t border-ink/15 py-10 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-2xl font-light text-ink">
            Christian Möller <span className="italic text-wine">· Tanzen</span>
          </p>

          <div className="flex items-center gap-3">
            <a
              href={SOCIALS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-wine hover:bg-wine hover:text-paper"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href={SOCIALS.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-wine hover:bg-wine hover:text-paper"
            >
              <Facebook className="h-5 w-5" />
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-mute">
            <span>&copy; {new Date().getFullYear()} Tanzen Christian Möller</span>
            <a href="#impressum" className="hover:text-ink underline-offset-4 hover:underline">
              Impressum
            </a>
            <a href="#datenschutz" className="hover:text-ink underline-offset-4 hover:underline">
              Datenschutz
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
