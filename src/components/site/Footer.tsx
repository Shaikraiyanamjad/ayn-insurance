import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/ayn-logo.png";

export function Footer() {
  return (
    <footer className="relative bg-navy text-white overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-40" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-12 w-12 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                <img src={logo} alt="AYN" className="h-8 w-8" />
              </div>
              <div>
                <div className="font-display text-xl font-semibold">AYN</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/60">
                  Insurance Academy
                </div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Empowering individuals to protect families and build wealth through professional
              insurance education, mentorship, and modern financial guidance.
            </p>
            <div className="mt-6">
              <label className="text-xs uppercase tracking-widest text-white/60">Newsletter</label>
              <div className="mt-2 flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm placeholder:text-white/50 focus:outline-none focus:border-accent"
                />
                <button className="px-5 py-3 rounded-xl bg-green-grad text-sm font-semibold uppercase tracking-wider hover:shadow-green transition-shadow">
                  Join
                </button>
              </div>
            </div>
          </div>

          <FooterCol
            title="Explore"
            items={[
              { to: "/about", label: "About" },
              { to: "/services", label: "Services" },
              { to: "/career", label: "Career" },
              { to: "/contact", label: "Contact" },
            ]}
          />
          <FooterCol
            title="Programs"
            items={[
              { to: "/services", label: "LIC Career Guidance" },
              { to: "/services", label: "Financial Planning" },
              { to: "/services", label: "Agency Development" },
              { to: "/services", label: "Wealth Protection" },
            ]}
          />

          <div>
            <h4 className="font-display text-base font-semibold mb-5 text-white">Reach Us</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <MapPin className="size-4 mt-0.5 text-accent-glow" />
                <span>AYN Tower, Financial District, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-accent-glow" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-accent-glow" />
                <span>hello@aynacademy.in</span>
              </li>
            </ul>
            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Instagram, Linkedin, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-lg glass flex items-center justify-center hover:bg-white/15 transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} AYN Insurance Academy. All rights reserved.</p>
          <p className="uppercase tracking-[0.2em]">Protect • Grow • Lead</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: { to: string; label: string }[] }) {
  return (
    <div>
      <h4 className="font-display text-base font-semibold mb-5 text-white">{title}</h4>
      <ul className="space-y-3 text-sm text-white/70">
        {items.map((it) => (
          <li key={it.label}>
            <Link to={it.to} className="hover:text-accent-glow transition-colors">
              {it.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
