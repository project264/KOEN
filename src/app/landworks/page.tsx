import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProjectGallery from "@/components/sections/ProjectGallery";
import CTASection from "@/components/sections/CTASection";
import StatsBar from "@/components/sections/StatsBar";
import { landworksServices } from "@/lib/data/services";
import { projects } from "@/lib/data/projects";
import { CheckCircle, Zap, Shield, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "KOEN Landworks | Land Clearing, Excavation & Site Work — Charlotte, NC",
  description:
    "KOEN Landworks delivers elite land clearing, site work, excavation, grading, forestry mulching, and drainage solutions across Charlotte, NC and surrounding areas.",
};

const stats = [
  { value: "300+", label: "Sites Cleared" },
  { value: "1M+", label: "Cubic Yards Moved" },
  { value: "15+", label: "Years Experience" },
  { value: "8", label: "Counties Served" },
];

const capabilities = [
  {
    icon: Zap,
    title: "GPS-Guided Precision",
    description: "Our fleet operates with GPS-guided grade control for accuracy that manual methods cannot match — saving time and material on every job.",
  },
  {
    icon: Shield,
    title: "Fully Licensed & Insured",
    description: "All operators are professionally trained. Every project carries full commercial liability and workers' compensation coverage.",
  },
  {
    icon: Target,
    title: "On-Budget, On-Schedule",
    description: "We operate with operational discipline — detailed project scoping, daily communication, and a commitment to delivering what we promise.",
  },
  {
    icon: CheckCircle,
    title: "Full-Service Capability",
    description: "From initial clearing through final grade, KOEN Landworks handles every phase of site development with our own equipment and crews.",
  },
];

const landworksProjects = projects.filter((p) => p.division === "landworks");

export default function LandworksPage() {
  return (
    <>
      <Hero
        overline="KOEN Landworks — Division I"
        headline={`Built to<br /><span style="color:#4A7C59">Move Earth.</span>`}
        subheadline="Heavy equipment. Experienced operators. Precision results. KOEN Landworks handles every phase of land clearing and site development — from first cut to final grade."
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "View Services", href: "#services" }}
        variant="landworks"
        minHeight="90vh"
      />

      <StatsBar stats={stats} division="landworks" />

      {/* CAPABILITIES */}
      <section className="section-padding" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="container-wide">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Why KOEN Landworks
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The Operational Standard
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <div key={cap.title} className="bg-koen-charcoal border border-white/5 p-8">
                  <div className="w-10 h-10 border mb-6 flex items-center justify-center" style={{ borderColor: "rgba(74,124,89,0.4)" }}>
                    <Icon className="w-5 h-5" style={{ color: "#4A7C59" }} />
                  </div>
                  <h3
                    className="text-lg font-display font-semibold text-koen-white mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {cap.title}
                  </h3>
                  <p
                    className="text-sm text-koen-ash leading-relaxed"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {cap.description}
                  </p>
                </div>
              );
            })}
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
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Our Services
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Landworks Services
            </h2>
            <p
              className="text-base text-koen-ash mt-3 max-w-xl"
              style={{ fontFamily: "var(--font-body)" }}
            >
              From first cut to final grade — every service your site requires, delivered by one team.
            </p>
          </div>
          <ServicesGrid services={landworksServices} division="landworks" columns={3} />
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-padding bg-koen-black border-t border-white/5">
        <div className="container-wide">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold"
                style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                How We Work
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              The KOEN Process
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-white/5">
            {[
              { step: "01", title: "Site Assessment", desc: "We visit every site in person before pricing. No surprises, no guesses — just accurate information." },
              { step: "02", title: "Detailed Proposal", desc: "You receive a clear, itemized scope of work with timeline and complete pricing before any commitment." },
              { step: "03", title: "Execution", desc: "Our crews and equipment arrive on schedule. We maintain daily communication throughout the project." },
              { step: "04", title: "Project Close", desc: "We walk the site with you at completion, verify results against scope, and address any questions." },
            ].map((step, i) => (
              <div
                key={step.step}
                className="p-8 lg:p-10 border-b sm:border-b-0 border-white/5"
                style={{
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,0.05)" : "none",
                }}
              >
                <div
                  className="text-5xl font-display font-bold mb-4 opacity-20"
                  style={{ color: "#4A7C59", fontFamily: "var(--font-display)" }}
                >
                  {step.step}
                </div>
                <h3
                  className="text-xl font-display font-semibold text-koen-white mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm text-koen-ash leading-relaxed"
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
      {landworksProjects.length > 0 && (
        <section className="section-padding bg-koen-charcoal border-t border-white/5">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="divider-gold-left" />
                  <span
                    className="text-xs tracking-widest uppercase font-semibold"
                    style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                  >
                    Our Work
                  </span>
                </div>
                <h2
                  className="text-4xl font-display font-bold text-koen-white"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Landworks Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 whitespace-nowrap"
                style={{ fontFamily: "var(--font-body)" }}
              >
                All Projects →
              </Link>
            </div>
            <ProjectGallery projects={landworksProjects} showFilter={false} limit={3} />
          </div>
        </section>
      )}

      <CTASection
        headline="Ready to Start Your Project?"
        subtext="Request a free on-site estimate. Our team will assess your site and deliver a complete, transparent proposal."
        division="landworks"
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
