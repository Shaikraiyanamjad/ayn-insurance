import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — AYN Insurance Academy" },
      { name: "description", content: "Talk to an AYN expert about insurance careers, training programs and financial planning." },
      { property: "og:title", content: "Contact AYN Insurance Academy" },
      { property: "og:description", content: "We're here to guide your insurance journey." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title={<>Let's <em className="italic text-gradient">talk.</em></>} subtitle="Reach out and our advisors will guide you to the right program in under 24 hours." />
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10">
          <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}} className="lg:col-span-2 space-y-4">
            {[
              { icon: Phone, t: "Call Us", d: "+91 98765 43210" },
              { icon: Mail, t: "Email", d: "hello@aynacademy.in" },
              { icon: MapPin, t: "Visit", d: "AYN Tower, Financial District, India" },
            ].map(({icon:Icon,t,d}) => (
              <div key={t} className="rounded-2xl p-6 bg-card shadow-card gradient-border flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-hero text-white flex items-center justify-center shadow-glow shrink-0"><Icon className="size-5"/></div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{t}</div>
                  <div className="font-display text-lg font-semibold mt-0.5">{d}</div>
                </div>
              </div>
            ))}
          </motion.div>
          <motion.form initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7,delay:0.1}} className="lg:col-span-3 rounded-3xl p-8 bg-card shadow-elegant gradient-border space-y-5" onSubmit={(e)=>e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="First name" />
              <Field label="Last name" />
            </div>
            <Field label="Email" type="email" />
            <Field label="Phone" type="tel" />
            <div>
              <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Message</label>
              <textarea rows={5} className="mt-2 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:border-primary focus:outline-none transition-colors" placeholder="Tell us about your goals…"/>
            </div>
            <button className="group inline-flex items-center gap-2 px-7 py-4 bg-hero text-white font-semibold uppercase tracking-wider text-sm rounded-2xl shadow-glow hover:shadow-elegant transition-all duration-500 ease-smooth hover:-translate-y-1">
              Send Message <Send className="size-4 group-hover:translate-x-1 transition-transform"/>
            </button>
          </motion.form>
        </div>
      </section>
    </>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">{label}</label>
      <input type={type} className="mt-2 w-full px-4 py-3 rounded-xl bg-secondary/40 border border-border focus:border-primary focus:outline-none transition-colors"/>
    </div>
  );
}
