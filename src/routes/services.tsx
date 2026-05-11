import { createFileRoute } from "@tanstack/react-router";
import { FinalCTA, Process, Services, WhyUs } from "@/components/sections/Sections";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — AYN Insurance Academy" },
      { name: "description", content: "Insurance training, LIC career guidance, financial planning, agency development and wealth protection programs." },
      { property: "og:title", content: "Services — AYN Insurance Academy" },
      { property: "og:description", content: "Eight pillars of insurance and financial excellence." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Our Services" title={<>Programs designed for <em className="italic text-gradient">excellence.</em></>} subtitle="From foundational training to leadership coaching — the AYN curriculum covers every step of your journey." />
      <Services />
      <WhyUs />
      <Process />
      <FinalCTA />
    </>
  ),
});
