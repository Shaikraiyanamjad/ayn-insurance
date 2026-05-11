import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  Award,
  BookOpen,
  Briefcase,
  ChevronDown,
  Compass,
  GraduationCap,
  HeartHandshake,
  LineChart,
  Quote,
  Rocket,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Umbrella,
  Users,
  Wallet,
} from "lucide-react";
import { useState } from "react";
import family from "@/assets/family-protection.jpg";
import training from "@/assets/training.jpg";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

export function TrustBar() {
  const items = [
    { icon: Shield, label: "LIC Guidance" },
    { icon: Award, label: "IRDAI Training" },
    { icon: TrendingUp, label: "Financial Growth" },
    { icon: Wallet, label: "Wealth Planning" },
    { icon: BookOpen, label: "Insurance Education" },
    { icon: Briefcase, label: "Career Opportunities" },
  ];
  return (
    <section className="relative -mt-12 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        {...fadeUp}
        className="glass-light rounded-3xl shadow-elegant p-6 sm:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
      >
        {items.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="group flex flex-col items-center gap-2 p-4 rounded-2xl hover:bg-white/80 transition-all duration-500 ease-smooth hover:-translate-y-1"
          >
            <div className="h-12 w-12 rounded-xl bg-hero text-white flex items-center justify-center shadow-glow group-hover:shadow-green transition-shadow">
              <Icon className="size-5" />
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-foreground/80 text-center">
              {label}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export function About() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute top-1/2 -left-40 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div {...fadeUp} className="relative">
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant">
            <img src={family} alt="Family protection" className="h-full w-full object-cover" />
          </div>
          <div className="absolute -bottom-8 -right-8 glass-light rounded-2xl p-6 shadow-elegant max-w-[260px] gradient-border">
            <div className="flex items-center gap-3">
              <Umbrella className="size-8 text-primary" />
              <div>
                <div className="font-display text-2xl font-semibold">15+</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">
                  Years protecting families
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -top-8 -left-8 glass-light rounded-2xl p-4 shadow-elegant gradient-border">
            <div className="flex items-center gap-2 text-sm font-semibold text-accent">
              <Sparkles className="size-4" />
              Trusted Mentorship
            </div>
          </div>
        </motion.div>

        <div>
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            Who We Are
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            Where <span className="text-gradient italic">protection</span> meets{" "}
            <span className="text-gradient italic">prosperity.</span>
          </motion.h2>
          <motion.p {...fadeUp} className="mt-6 text-lg text-muted-foreground leading-relaxed">
            AYN Insurance Academy is a modern insurance education and financial growth platform
            dedicated to helping individuals secure their future while building rewarding careers in
            the insurance industry.
          </motion.p>
          <motion.p {...fadeUp} className="mt-4 text-lg text-muted-foreground leading-relaxed">
            We believe insurance is not just about policies — it is about protecting dreams,
            creating wealth, and empowering families with financial confidence.
          </motion.p>

          <motion.div {...fadeUp} className="mt-10 grid sm:grid-cols-2 gap-4">
            {[
              { icon: HeartHandshake, t: "Trust First", d: "Ethical guidance, always." },
              { icon: Trophy, t: "Proven Results", d: "98% career success rate." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t} className="rounded-2xl p-5 bg-card shadow-card gradient-border">
                <Icon className="size-6 text-accent" />
                <div className="font-display font-semibold mt-3">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{d}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const cards = [
    { icon: GraduationCap, t: "Expert Mentorship", d: "Learn from veteran advisors with decades of insurance excellence." },
    { icon: Rocket, t: "Career Development", d: "Structured programs that fast-track your growth." },
    { icon: Compass, t: "Field Training", d: "Real client experience under expert supervision." },
    { icon: Target, t: "Modern Sales", d: "Contemporary strategies that convert with integrity." },
    { icon: TrendingUp, t: "Financial Growth", d: "Personal wealth roadmaps built alongside your career." },
    { icon: HeartHandshake, t: "Lifetime Support", d: "We stay with you long after onboarding." },
    { icon: Trophy, t: "Leadership Track", d: "From advisor to agency leader with clear milestones." },
    { icon: Shield, t: "Protection Planning", d: "Master the craft of safeguarding families and dreams." },
  ];
  return (
    <section className="relative py-32 bg-secondary/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            Why AYN
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            A complete <span className="text-gradient italic">ecosystem</span> for ambitious advisors.
          </motion.h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(({ icon: Icon, t, d }, i) => (
            <motion.div
              key={t}
              {...fadeUp}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative rounded-2xl p-6 bg-card shadow-card gradient-border hover:-translate-y-2 transition-all duration-500 ease-smooth hover:shadow-elegant"
            >
              <div className="h-12 w-12 rounded-xl bg-hero text-white flex items-center justify-center shadow-glow group-hover:shadow-green transition-shadow">
                <Icon className="size-5" />
              </div>
              <h3 className="font-display text-lg font-semibold mt-5">{t}</h3>
              <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{d}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const services = [
    { icon: GraduationCap, t: "Insurance Training Programs", d: "Comprehensive curriculum from fundamentals to mastery." },
    { icon: Briefcase, t: "LIC Career Guidance", d: "Structured paths into the LIC ecosystem." },
    { icon: LineChart, t: "Financial Planning Education", d: "Become a trusted financial coach for your clients." },
    { icon: Users, t: "Agency Development", d: "Build and scale your own high-performing agency." },
    { icon: Shield, t: "Wealth Protection", d: "Strategies that safeguard family legacies." },
    { icon: Wallet, t: "Retirement Planning", d: "Design retirement plans that actually work." },
    { icon: HeartHandshake, t: "Family Security Consultation", d: "Personalized protection blueprints." },
    { icon: Rocket, t: "Entrepreneurship", d: "Turn your advisory practice into a thriving business." },
  ];
  return (
    <section id="services" className="relative py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
              Our Expertise
            </motion.div>
            <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05] max-w-2xl">
              Eight pillars of <span className="text-gradient italic">excellence.</span>
            </motion.h2>
          </div>
          <motion.p {...fadeUp} className="text-muted-foreground max-w-md">
            Every program is crafted by industry veterans and refined through thousands of advisor
            success stories.
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, t, d }, i) => (
            <motion.div
              key={t}
              {...fadeUp}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl p-7 bg-card shadow-card border border-border hover:border-transparent transition-all duration-500 ease-smooth hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-hero opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="h-12 w-12 rounded-xl bg-secondary group-hover:bg-white/15 group-hover:backdrop-blur text-primary group-hover:text-white flex items-center justify-center transition-colors">
                  <Icon className="size-5" />
                </div>
                <h3 className="font-display text-xl font-semibold mt-6 group-hover:text-white transition-colors">
                  {t}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-white/80 mt-3 leading-relaxed transition-colors">
                  {d}
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-primary group-hover:text-accent-glow transition-colors">
                  Learn More →
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Career() {
  return (
    <section className="relative py-32 bg-navy text-white overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-50" />
      <div className="absolute top-20 right-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse-glow" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-accent-glow font-semibold mb-4">
            Career Opportunity
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            Build your career with <span className="italic text-gradient-light">purpose.</span>
          </motion.h2>
          <motion.p {...fadeUp} className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
            Join a new generation of insurance professionals and unlock unlimited earning potential
            while making a real impact in people's lives.
          </motion.p>

          <motion.div {...fadeUp} className="mt-10 grid grid-cols-3 gap-4">
            {[
              { v: "₹12L+", l: "Avg Year-1 Income" },
              { v: "5x", l: "Income Growth" },
              { v: "100%", l: "Flexible Hours" },
            ].map((s) => (
              <div key={s.l} className="glass rounded-2xl p-4 text-center">
                <div className="font-display text-2xl font-semibold text-gradient-light">{s.v}</div>
                <div className="text-[10px] uppercase tracking-wider text-white/60 mt-1">{s.l}</div>
              </div>
            ))}
          </motion.div>

          <motion.div {...fadeUp} className="mt-10">
            <Link
              to="/career"
              className="inline-flex items-center gap-2 px-7 py-4 bg-green-grad text-white font-semibold uppercase tracking-wider text-sm rounded-2xl shadow-green hover:shadow-elegant transition-all duration-500 ease-smooth hover:-translate-y-1"
            >
              Become an Insurance Advisor
            </Link>
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="relative">
          <div className="glass rounded-3xl p-8 shadow-elegant">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-xs uppercase tracking-wider text-white/60">Income Roadmap</div>
                <div className="font-display text-2xl font-semibold">Your 5-Year Curve</div>
              </div>
              <div className="text-xs px-3 py-1.5 rounded-full bg-accent/20 text-accent-glow font-semibold">
                +427% Growth
              </div>
            </div>

            {/* Mini chart */}
            <div className="h-48 relative">
              <svg viewBox="0 0 400 180" className="w-full h-full">
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.74 0.18 142)" stopOpacity="0.5" />
                    <stop offset="100%" stopColor="oklch(0.74 0.18 142)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 160 L 80 130 L 160 110 L 240 75 L 320 50 L 400 20 L 400 180 L 0 180 Z"
                  fill="url(#g1)"
                />
                <path
                  d="M 0 160 L 80 130 L 160 110 L 240 75 L 320 50 L 400 20"
                  stroke="oklch(0.74 0.18 142)"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                {[[0,160],[80,130],[160,110],[240,75],[320,50],[400,20]].map(([x,y],i) => (
                  <circle key={i} cx={x} cy={y} r="5" fill="white" stroke="oklch(0.74 0.18 142)" strokeWidth="2"/>
                ))}
              </svg>
            </div>
            <div className="grid grid-cols-6 text-[10px] uppercase tracking-wider text-white/50">
              {["Y1","Y2","Y3","Y4","Y5","Y6"].map(y => <div key={y} className="text-center">{y}</div>)}
            </div>

            <div className="mt-6 space-y-3">
              {[
                { l: "Active Clients", v: "240", g: 70 },
                { l: "Renewal Income", v: "₹4.8L", g: 88 },
                { l: "Team Size", v: "32", g: 55 },
              ].map((m) => (
                <div key={m.l}>
                  <div className="flex justify-between text-xs text-white/70 mb-1">
                    <span>{m.l}</span>
                    <span className="font-semibold text-white">{m.v}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-green-grad" style={{ width: `${m.g}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    { icon: BookOpen, t: "Registration", d: "Begin with a personal consultation and onboarding." },
    { icon: GraduationCap, t: "Professional Training", d: "Master the curriculum through expert-led sessions." },
    { icon: Award, t: "Certification Guidance", d: "We guide you through IRDAI certification end-to-end." },
    { icon: Compass, t: "Field Mentorship", d: "Real clients, real cases, with mentor support." },
    { icon: Rocket, t: "Career Launch", d: "Hit the ground running with your client pipeline." },
    { icon: Trophy, t: "Growth & Leadership", d: "Scale into team-building and agency ownership." },
  ];
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            Training Process
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            From beginner to <span className="text-gradient italic">leader</span> in six steps.
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div {...fadeUp} className="relative aspect-square rounded-3xl overflow-hidden shadow-elegant order-2 lg:order-1">
            <img src={training} alt="Training" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent" />
          </motion.div>

          <div className="relative order-1 lg:order-2">
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-primary via-accent to-transparent" />
            <ol className="space-y-6">
              {steps.map(({ icon: Icon, t, d }, i) => (
                <motion.li
                  key={t}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative pl-20"
                >
                  <div className="absolute left-0 top-0 h-12 w-12 rounded-2xl bg-hero text-white flex items-center justify-center shadow-glow z-10">
                    <Icon className="size-5" />
                  </div>
                  <div className="rounded-2xl p-5 bg-card shadow-card gradient-border">
                    <div className="text-xs uppercase tracking-wider text-accent font-semibold">
                      Step {String(i + 1).padStart(2, "0")}
                    </div>
                    <h3 className="font-display text-xl font-semibold mt-1">{t}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{d}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  const items = [
    {
      q: "AYN Insurance Academy changed my financial future and helped me build confidence as an insurance professional.",
      n: "Priya Sharma",
      r: "Senior Advisor, Mumbai",
    },
    {
      q: "The mentorship is unmatched. I went from zero clients to running my own agency in two years.",
      n: "Rahul Verma",
      r: "Agency Leader, Delhi",
    },
    {
      q: "Finally an academy that treats insurance as a real profession. The training is world-class.",
      n: "Anita Desai",
      r: "Wealth Consultant, Bangalore",
    },
  ];
  return (
    <section className="relative py-32 bg-secondary/40 overflow-hidden">
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 h-96 w-[60rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            Success Stories
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            Real careers. <span className="text-gradient italic">Real results.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.figure
              key={t.n}
              {...fadeUp}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl p-8 glass-light shadow-card gradient-border"
            >
              <Quote className="size-8 text-primary/30" />
              <blockquote className="font-display text-lg leading-relaxed mt-4 text-foreground/90">
                "{t.q}"
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-hero text-white flex items-center justify-center font-display font-semibold">
                  {t.n[0]}
                </div>
                <div>
                  <div className="font-semibold">{t.n}</div>
                  <div className="text-xs text-muted-foreground">{t.r}</div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Growth() {
  return (
    <section className="relative py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            Financial Growth
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            Your <span className="text-gradient italic">growth</span> starts here.
          </motion.h2>
          <motion.p {...fadeUp} className="mt-6 text-lg text-muted-foreground max-w-xl">
            Visualize your wealth trajectory with our financial freedom roadmap — built around
            renewals, referrals and recurring income.
          </motion.p>

          <motion.div {...fadeUp} className="mt-10 space-y-4">
            {[
              { l: "Recurring Renewal Income", v: 92 },
              { l: "Client Referral Network", v: 76 },
              { l: "Passive Income Streams", v: 64 },
            ].map((m) => (
              <div key={m.l} className="rounded-2xl p-5 bg-card shadow-card gradient-border">
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium">{m.l}</span>
                  <span className="font-display font-semibold text-primary">{m.v}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${m.v}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bg-green-grad"
                  />
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div {...fadeUp} className="relative">
          <div className="rounded-3xl bg-hero text-white p-8 shadow-elegant overflow-hidden relative">
            <div className="absolute inset-0 bg-radial-glow opacity-60" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-white/60">Total Portfolio</div>
                  <div className="font-display text-4xl font-semibold mt-1">₹ 1.84 Cr</div>
                </div>
                <div className="px-3 py-1.5 rounded-full bg-accent/20 text-accent-glow text-xs font-semibold">
                  ↑ 32.4%
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { l: "Active Plans", v: "186" },
                  { l: "Annual Premium", v: "₹ 42L" },
                  { l: "Renewals", v: "₹ 28L" },
                  { l: "Bonuses", v: "₹ 12L" },
                ].map((s) => (
                  <div key={s.l} className="glass rounded-xl p-4">
                    <div className="text-xs text-white/60 uppercase tracking-wider">{s.l}</div>
                    <div className="font-display text-xl font-semibold mt-1">{s.v}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 h-32">
                <svg viewBox="0 0 400 120" className="w-full h-full">
                  <defs>
                    <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M 0 100 C 60 80, 100 90, 160 60 S 280 30, 400 20 L 400 120 L 0 120 Z" fill="url(#g2)" />
                  <path d="M 0 100 C 60 80, 100 90, 160 60 S 280 30, 400 20" stroke="white" strokeWidth="2.5" fill="none" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function FAQ() {
  const items = [
    { q: "How do I start my insurance career?", a: "Simply register on our site, attend a free orientation session, and our advisors will guide you through the next steps including IRDAI certification and onboarding." },
    { q: "Do I need prior experience?", a: "No prior experience is required. Our curriculum is built to take complete beginners to confident professionals." },
    { q: "What training is provided?", a: "From insurance fundamentals and product knowledge to sales psychology, financial planning and leadership development." },
    { q: "How can insurance create financial freedom?", a: "Through recurring renewal income, scaling your client base, and building your own agency — insurance offers compounding earnings." },
    { q: "What support does AYN provide?", a: "Lifetime mentorship, marketing tools, certification guidance, ongoing training and a thriving community of fellow advisors." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative py-32 bg-secondary/40">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div {...fadeUp} className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">
            FAQ
          </motion.div>
          <motion.h2 {...fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.05]">
            Questions, <span className="text-gradient italic">answered.</span>
          </motion.h2>
        </div>

        <div className="space-y-3">
          {items.map((it, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={it.q}
                {...fadeUp}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="rounded-2xl bg-card shadow-card gradient-border overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left"
                >
                  <span className="font-display text-lg font-semibold">{it.q}</span>
                  <ChevronDown
                    className={`size-5 text-primary shrink-0 transition-transform duration-500 ease-smooth ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ease-smooth ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{it.a}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section className="relative py-32 bg-hero text-white overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-60" />
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] [background-size:24px_24px]" />
      <div className="absolute -top-20 right-0 h-[30rem] w-[30rem] rounded-full bg-accent/30 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 -left-20 h-[28rem] w-[28rem] rounded-full bg-primary-glow/30 blur-3xl animate-pulse-glow" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div {...fadeUp} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium uppercase tracking-[0.2em] mb-8">
          <Sparkles className="size-3.5 text-accent-glow" />
          Your Journey Awaits
        </motion.div>
        <motion.h2 {...fadeUp} className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.02]">
          Protect futures.
          <br />
          Build wealth. <span className="italic text-gradient-light">Create impact.</span>
        </motion.h2>
        <motion.p {...fadeUp} className="mt-8 text-lg lg:text-xl text-white/75 max-w-2xl mx-auto">
          Start your journey with AYN Insurance Academy and unlock opportunities for lifelong growth
          and financial success.
        </motion.p>
        <motion.div {...fadeUp} className="mt-10 flex flex-wrap justify-center gap-4">
          <Link to="/career" className="group inline-flex items-center gap-2 px-7 py-4 bg-white text-primary font-semibold uppercase tracking-wider text-sm rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500 ease-smooth hover:-translate-y-1">
            Join Now
          </Link>
          <Link to="/contact" className="group inline-flex items-center gap-2 px-7 py-4 glass text-white font-semibold uppercase tracking-wider text-sm rounded-2xl hover:bg-white/15 transition-all duration-500 ease-smooth hover:-translate-y-1">
            Talk to an Expert
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
