import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#taenze", label: "Tänze", dot: "bg-sun" },
  { href: "#ueber-mich", label: "Über mich", dot: "bg-lilac-bright" },
  { href: "#kurse", label: "Kurse", dot: "bg-mint-bright" },
  { href: "#linedance", label: "Line Dance", dot: "bg-coral-bright" },
  { href: "#kontakt", label: "Kontakt", dot: "bg-ink" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 md:px-6 md:pt-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-300 ${
          scrolled || open ? "bg-white/95 shadow-soft backdrop-blur" : "bg-white/70 backdrop-blur"
        }`}
      >
        <a href="#top" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-coral font-display text-sm font-extrabold text-white">
            CM
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink">
            Christian Möller
            <span className="hidden sm:inline font-hand text-xl font-bold text-coral"> tanzt</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="group flex items-center gap-2 rounded-full px-4 py-2 text-[15px] font-medium text-ink-soft transition-colors hover:bg-cream hover:text-ink"
              >
                <span className={`h-2 w-2 rounded-full ${l.dot} transition-transform group-hover:scale-150`} />
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#kurse" className="hidden lg:inline-flex btn-coral !px-5 !py-2.5">
          Jetzt anmelden
        </a>

        <button
          type="button"
          className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden mx-auto mt-3 max-w-6xl rounded-blob bg-white p-4 shadow-soft animate-fadeIn">
          <ul className="space-y-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-4 rounded-2xl px-4 py-4 font-display text-2xl font-bold text-ink active:bg-cream"
                >
                  <span className={`h-3 w-3 rounded-full ${l.dot}`} />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#kurse" onClick={() => setOpen(false)} className="btn-coral mt-3 w-full">
            Jetzt anmelden
          </a>
        </div>
      )}
    </header>
  );
}
