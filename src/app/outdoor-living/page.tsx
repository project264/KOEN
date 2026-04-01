import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProjectGallery from "@/components/sections/ProjectGallery";
import CTASection from "@/components/sections/CTASection";
import StatsBar from "@/components/sections/StatsBar";
import { outdoorLivingServices } from "@/lib/data/services";
import { projects } from "@/lib/data/projects";
import { Layers, Palette, Award, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "KOEN Outdoor Living | Paver Patios, Pools & Luxury Outdoor Spaces — Charlotte, NC",
  description:
    "KOEN Outdoor Living creates premium outdoor spaces — paver patios, fiberglass pools, decks, fireplaces, and complete outdoor living design-build in Charlotte, NC.",
};

const stats = [
  { value: "200+", label: "Outdoor Spaces Built" },
  { value: "50+", label: "Pool Installations" },
  { value: "10K+", label: "Sq Ft of Pavers" },
  { value: "5★", label: "Average Rating" },
];

const pillars = [
  {
    icon: Palette,
    title: "Design-Led Approach",
    description: "Every project begins with a comprehensive design process. We create detailed plans that visualize your space before a single stone is laid.",
  },
  {
    icon: Award,
    title: "Premium Materials Only",
    description: "We specify and install only materials that hold up beautifully — premium pavers, hardwoods, natural stone, and industry-leading pool shells.",
  },
  {
    icon: Layers,
    title: "Integrated Project Delivery",
    description: "Hardscape, pools, fire features, lighting, and structures are designed together and built by our crews — no fragmented subcontractors.",
  },
  {
    icon: Clock,
    title: "Built to Last Decades",
    description: "Proper base preparation, correct installation methods, and premium materials mean KOEN Outdoor Living projects remain beautiful for 20+ years.",
  },
];

const outdoorProjects = projects.filter((p) => p.division === "outdoor-living");

export default function OutdoorLivingPage() {
  return (
    <>
      <Hero
        overline="KOEN Outdoor Living — Division II"
        headline={`Designed for<br /><span style="color:#C8A96E">the Life You Want.</span>`}
        subheadline="Luxury paver patios, fiberglass pools, outdoor kitchens, fireplaces, and complete outdoor room design-build. KOEN Outdoor Living transforms properties into destinations."
        primaryCTA={{ label: "Start Your Design", href: "/contact" }}
        secondaryCTA={{ label: "View Portfolio", href: "#services" }}
        variant="outdoor"
        minHeight="90vh"
      />

      <StatsBar stats={stats} division="outdoor-living" />

      {/* DESIGN PHILOSOPHY */}
      <section className="section-padding" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Our Philosophy
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Your Outdoor Space<br />
                <span className="text-gradient-gold">Is an Extension</span><br />
                of Your Home.
              </h2>
              <p
                className="text-base text-koen-ash leading-relaxed mb-5 max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                The finest outdoor living spaces don&rsquo;t happen by accident. They result from intentional design, premium materials, and construction methods that prioritize longevity over speed.
              </p>
              <p
                className="text-base text-koen-ash leading-relaxed max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                KOEN Outdoor Living approaches every project as a design exercise first. We understand how light moves through a space, how traffic flows around a pool, how fire and water interact with surrounding hardscape. That knowledge produces results that look and feel intentional.
              </p>
            </div>

            {/* Pillar cards */}
            <div className="grid grid-cols-2 gap-4">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="bg-koen-charcoal border border-white/5 p-6">
                    <div className="w-9 h-9 border border-koen-gold/30 flex items-center justify-center mb-4">
                      <Icon className="w-4 h-4 text-koen-gold" />
                    </div>
                    <h3
                      className="text-base font-display font-semibold text-koen-white mb-2 leading-snug"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {pillar.title}
                    </h3>
                    <p
                      className="text-xs text-koen-ash leading-relaxed"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="section-padding" style={{ backgroundColor: "#111111" }}>
        <div className="container-wide">
          <div className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="divider-gold-left" />
              <span
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Our Services
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Outdoor Living Services
            </h2>
            <p
              className="text-base text-koen-ash mt-3 max-w-xl"
              style={{ fontFamily: "var(--font-body)" }}
            >
              From a single patio to a complete outdoor room — every service designed and built in-house.
            </p>
          </div>
          <ServicesGrid services={outdoorLivingServices} division="outdoor-living" columns={3} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-padding bg-koen-black border-t border-white/5">
        <div className="container-wide">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Design-Build Process
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              From Vision to Reality
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-0 border border-white/5">
            {[
              { step: "01", title: "Discovery", desc: "Site visit and in-depth consultation to understand your vision, lifestyle, and goals." },
              { step: "02", title: "Design", desc: "We develop a full design with material selections, layout plans, and visual renderings." },
              { step: "03", title: "Proposal", desc: "Detailed, itemized quote with complete scope and transparent pricing. No surprises." },
              { step: "04", title: "Build", desc: "Our dedicated crews execute the design with precision and consistent communication." },
              { step: "05", title: "Reveal", desc: "Final walkthrough, quality verification, and handover of a space that exceeds expectations." },
            ].map((step, i) => (
              <div
                key={step.step}
                className="p-8 border-b sm:border-b-0 border-white/5"
                style={{
                  borderRight: i < 4 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <div
                  className="text-4xl font-display font-bold mb-4 opacity-25"
                  style={{ color: "#C8A96E", fontFamily: "var(--font-display)" }}
                >
                  {step.step}
                </div>
                <h3
                  className="text-base font-display font-semibold text-koen-white mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-xs text-koen-ash leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      {outdoorProjects.length > 0 && (
        <section className="section-padding bg-koen-charcoal border-t border-white/5">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="divider-gold-left" />
                  <span
                    className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                    style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                  >
                    Portfolio
                  </span>
                </div>
                <h2
                  className="text-4xl font-display font-bold text-koen-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Outdoor Living Portfolio
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 whitespace-nowrap"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Full Portfolio →
              </Link>
            </div>
            <ProjectGallery projects={outdoorProjects} showFilter={false} limit={3} />
          </div>
        </section>
      )}

      <CTASection
        headline="Let's Design Your Outdoor Space."
        subtext="Start with a free design consultation. Tell us your vision and we'll show you what's possible."
        division="outdoor-living"
        primaryCTA={{ label: "Start Your Design", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
