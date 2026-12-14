import { useEffect, useState } from "react";

const links = [
  { href: "#ueber-mich", label: "Über mich" },
  { href: "#taenze", label: "Repertoire" },
  { href: "#kurse", label: "Kurse" },
  { href: "#linedance", label: "Line Dance" },
  { href: "#kontakt", label: "Kontakt" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        solid ? "border-b border-gold/15 bg-night/90 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" onClick={() => setOpen(false)} className="group flex items-center gap-4">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 font-serif text-lg italic text-gold transition-colors group-hover:bg-gold group-hover:text-night">
            CM
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-serif text-xl text-ivory">Christian Möller</span>
            <span className="mt-1 text-[10px] uppercase tracking-[0.35em] text-ivory-mute">Tanzlehrer · Neuried</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-[12px] uppercase tracking-[0.24em] text-ivory-soft transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all hover:text-ivory hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#kurse" className="btn-gold hidden !px-6 !py-3 lg:inline-flex">
          Anmelden
        </a>

        <button
          type="button"
          className="flex h-11 items-center gap-3 text-[11px] uppercase tracking-[0.3em] text-ivory lg:hidden"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Schließen" : "Menü"}
          <span className="relative block h-3 w-6">
            <span
              className={`absolute left-0 h-px w-6 bg-gold transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-px w-6 bg-gold transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </nav>

      {open && (
        <div className="h-[calc(100dvh-76px)] overflow-y-auto border-t border-gold/15 bg-night px-6 pb-10 pt-6 animate-fadeIn lg:hidden">
          <ul>
            {links.map((l, i) => (
              <li key={l.href} className="border-b border-ivory/10">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-5 py-5 font-serif text-4xl text-ivory active:text-gold"
                >
                  <span className="w-6 font-serif text-base italic text-gold">{String(i + 1).padStart(2, "0")}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#kurse" onClick={() => setOpen(false)} className="btn-gold mt-10 w-full">
            Jetzt anmelden
          </a>
        </div>
      )}
    </header>
  );
}
