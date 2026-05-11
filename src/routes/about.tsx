import { createFileRoute } from "@tanstack/react-router";
import { About, FinalCTA, Testimonials, TrustBar } from "@/components/sections/Sections";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — AYN Insurance Academy" },
      { name: "description", content: "Learn how AYN Insurance Academy empowers families and advisors through premium insurance education and mentorship." },
      { property: "og:title", content: "About AYN Insurance Academy" },
      { property: "og:description", content: "Where protection meets prosperity." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="About AYN" title={<>Our story is built on <em className="italic text-gradient">trust.</em></>} subtitle="A modern academy committed to financial empowerment, professional excellence and family protection." />
      <TrustBar />
      <About />
      <Testimonials />
      <FinalCTA />
    </>
  ),
});
