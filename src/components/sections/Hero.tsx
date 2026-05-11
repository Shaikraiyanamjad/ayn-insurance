import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Sparkles, TrendingUp, Users } from "lucide-react";
import heroImg from "@/assets/hero-advisor.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-hero text-white">
      {/* Background atmosphere */}
      <div className="absolute inset-0 bg-radial-glow opacity-70" />
      <div className="absolute inset-0 [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:32px_32px] opacity-40" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-primary-glow/30 blur-3xl animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-40 pb-24 lg:pt-48 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs font-medium uppercase tracking-[0.2em] mb-8"
            >
              <Sparkles className="size-3.5 text-accent-glow" />
              Premium Insurance Mentorship
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[1.02] tracking-tight"
            >
              Build <span className="italic text-gradient-light">Wealth</span>
              <br />
              While Protecting{" "}
              <span className="relative inline-block">
                <span className="italic">Lives.</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full h-3 text-accent-glow"
                  viewBox="0 0 200 12"
                  fill="none"
                >
                  <path
                    d="M2 8 Q 50 2, 100 6 T 198 5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 text-lg lg:text-xl text-white/75 leading-relaxed max-w-2xl"
            >
              AYN Insurance Academy empowers you to master insurance, create financial freedom and
              build a future-proof career through expert mentorship, structured training and modern
              opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                to="/career"
                className="group inline-flex items-center gap-2 px-7 py-4 bg-white text-primary font-semibold uppercase tracking-wider text-sm rounded-2xl shadow-elegant hover:shadow-glow transition-all duration-500 ease-smooth hover:-translate-y-1"
              >
                Start Your Journey
                <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/career"
                className="group inline-flex items-center gap-2 px-7 py-4 glass text-white font-semibold uppercase tracking-wider text-sm rounded-2xl hover:bg-white/15 transition-all duration-500 ease-smooth hover:-translate-y-1"
              >
                Become an Advisor
              </Link>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl"
            >
              {[
                { v: "10K+", l: "Families Guided" },
                { v: "500+", l: "Advisors Trained" },
                { v: "98%", l: "Success Rate" },
                { v: "15+", l: "Years Experience" },
              ].map((s) => (
                <div key={s.l} className="">
                  <div className="font-display text-3xl lg:text-4xl font-semibold text-gradient-light">
                    {s.v}
                  </div>
                  <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-white/60">
                    {s.l}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              {/* Card glow */}
              <div className="absolute -inset-6 bg-accent/30 blur-3xl rounded-full" />

              {/* Main image card */}
              <div className="relative h-full w-full rounded-3xl overflow-hidden shadow-elegant border border-white/20">
                <img src={heroImg} alt="Advisor" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-xs uppercase tracking-[0.2em] text-white/70">Top Advisor</div>
                  <div className="font-display text-xl font-semibold mt-1">Aarav Mehta</div>
                  <div className="text-sm text-white/70">Senior Wealth Mentor</div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-8 glass rounded-2xl p-4 w-56 shadow-elegant"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-green-grad flex items-center justify-center">
                    <TrendingUp className="size-5" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">Income</div>
                    <div className="font-display text-lg font-semibold">+184% YoY</div>
                  </div>
                </div>
                <div className="mt-3 h-12 flex items-end gap-1">
                  {[30, 45, 35, 60, 50, 75, 65, 90].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-accent to-accent-glow"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 w-52 shadow-elegant"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <Shield className="size-5 text-accent-glow" />
                  </div>
                  <div>
                    <div className="text-xs text-white/60 uppercase tracking-wider">Protected</div>
                    <div className="font-display text-lg font-semibold">12,480 lives</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-1/2 -right-10 glass rounded-2xl p-3 shadow-elegant"
              >
                <div className="flex items-center gap-2">
                  <Users className="size-4 text-accent-glow" />
                  <div className="text-xs">
                    <div className="font-semibold">500+ advisors</div>
                    <div className="text-white/60">in training</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
