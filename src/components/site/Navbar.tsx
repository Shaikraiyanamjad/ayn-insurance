import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/ayn-logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/career", label: "Career" },
  { to: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(h > 0 ? (window.scrollY / h) * 100 : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-smooth ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        <div
          className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-500 ease-smooth bg-white/90 backdrop-blur-xl border border-border/60 rounded-2xl ${
            scrolled ? "shadow-card" : "shadow-sm"
          }`}
        >
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative h-10 w-10 rounded-xl bg-hero flex items-center justify-center overflow-hidden">
                <img src={logo} alt="AYN" className="h-7 w-7 object-contain" />
              </div>
              <div className="leading-tight">
                <div className="font-display text-lg font-semibold tracking-tight text-foreground">AYN</div>
                <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                  Insurance Academy
                </div>
              </div>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  activeOptions={{ exact: l.to === "/" }}
                  className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary rounded-lg transition-colors hover:bg-muted/60"
                  activeProps={{ className: "text-primary" }}
                >
                  {l.label}
                </Link>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3">
              <Link
                to="/contact"
                className="px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground bg-hero rounded-xl hover:shadow-elegant transition-all duration-500 ease-smooth hover:-translate-y-0.5"
              >
                Get Started
              </Link>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg hover:bg-muted"
              aria-label="menu"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {/* Scroll progress */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent">
          <div
            className="h-full bg-green-grad transition-[width] duration-150"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 md:hidden pt-24 px-4 bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col gap-2">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="px-4 py-3 rounded-xl text-base font-medium hover:bg-muted"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 px-5 py-3 text-center text-sm font-semibold uppercase tracking-wider text-primary-foreground bg-hero rounded-xl shadow-glow"
            >
              Get Started
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
