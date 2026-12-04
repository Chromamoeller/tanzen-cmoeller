import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#taenze", label: "Tänze" },
  { href: "#ueber-mich", label: "Über mich" },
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || open
          ? "bg-paper/90 backdrop-blur-md border-b border-ink/10"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-xl md:text-2xl font-normal tracking-tight text-ink">
            Christian Möller
          </span>
          <span className="hidden sm:inline eyebrow text-[10px] text-wine">
            Tanzen
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative text-sm text-ink-soft transition-colors hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-wine after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#kurse" className="hidden lg:inline-flex btn-wine !px-5 !py-2.5">
          Jetzt anmelden
        </a>

        <button
          type="button"
          className="lg:hidden -mr-2 p-2 text-ink"
          aria-label={open ? "Menü schließen" : "Menü öffnen"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden h-[calc(100dvh-65px)] bg-paper px-6 pt-10 animate-fadeIn">
          <ul className="space-y-2">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-ink/10 py-4 font-display text-4xl font-light text-ink"
                >
                  <span className="font-display text-sm italic text-wine">
                    0{i + 1}
                  </span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
