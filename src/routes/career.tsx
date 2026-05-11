import { createFileRoute } from "@tanstack/react-router";
import { Career, FinalCTA, Growth, Process, Testimonials } from "@/components/sections/Sections";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/career")({
  head: () => ({
    meta: [
      { title: "Career — AYN Insurance Academy" },
      { name: "description", content: "Become an insurance advisor and unlock unlimited earning potential with structured mentorship at AYN." },
      { property: "og:title", content: "Career — AYN Insurance Academy" },
      { property: "og:description", content: "Build your career with purpose. Become an insurance advisor today." },
    ],
  }),
  component: () => (
    <>
      <PageHeader eyebrow="Career" title={<>Your career, with <em className="italic text-gradient">purpose.</em></>} subtitle="Join a new generation of insurance professionals and unlock financial freedom while making a real impact." />
      <Career />
      <Process />
      <Growth />
      <Testimonials />
      <FinalCTA />
    </>
  ),
});
