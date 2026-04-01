import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import ProjectGallery from "@/components/sections/ProjectGallery";
import CTASection from "@/components/sections/CTASection";
import { projects } from "@/lib/data/projects";

export const metadata: Metadata = {
  title: "Projects | KOEN",
  description: "View KOEN's portfolio of land clearing, site work, excavation, paver patios, pool installations, and luxury outdoor living projects across Charlotte, NC.",
};

export default function ProjectsPage() {
  return (
    <>
      <Hero
        overline="Our Work"
        headline={`The KOEN<br /><span style="color:#C8A96E">Portfolio.</span>`}
        subheadline="Every project represents a commitment to precision, craftsmanship, and results that exceed expectations."
        variant="home"
        minHeight="60vh"
        scrollIndicator={false}
      />

      <section className="section-padding bg-koen-black">
        <div className="container-wide">
          <div className="mb-10">
            <p
              className="text-sm text-koen-ash"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {projects.length} Projects — Filter by division below
            </p>
          </div>
          <ProjectGallery projects={projects} showFilter={true} />
        </div>
      </section>

      <CTASection
        headline="Ready to Add Your Project to the Portfolio?"
        subtext="Request a free estimate and let's discuss what KOEN can deliver for your property."
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
