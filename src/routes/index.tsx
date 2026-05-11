import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/sections/Hero";
import {
  About,
  Career,
  FAQ,
  FinalCTA,
  Growth,
  Process,
  Services,
  Testimonials,
  TrustBar,
  WhyUs,
} from "@/components/sections/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AYN Insurance Academy — Build Wealth While Protecting Lives" },
      {
        name: "description",
        content:
          "Premium insurance education, LIC career guidance and financial growth mentorship. Join 500+ advisors building wealth at AYN Insurance Academy.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <WhyUs />
      <Services />
      <Career />
      <Process />
      <Testimonials />
      <Growth />
      <FAQ />
      <FinalCTA />
    </>
  );
}
