import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative pt-40 pb-20 bg-hero text-white overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow opacity-60" />
      <div className="absolute -top-20 right-0 h-96 w-96 rounded-full bg-accent/20 blur-3xl animate-pulse-glow" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6}} className="text-xs uppercase tracking-[0.25em] text-accent-glow font-semibold mb-5">
          {eyebrow}
        </motion.div>
        <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.1}} className="font-display text-5xl sm:text-6xl lg:text-7xl font-medium leading-[1.05]">
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.2}} className="mt-6 text-lg text-white/75 max-w-2xl mx-auto">
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
