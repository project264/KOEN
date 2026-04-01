import type { Metadata } from "next";
import Link from "next/link";
import { motion } from "framer-motion";
import Hero from "@/components/sections/Hero";
import DivisionsSection from "@/components/sections/DivisionsSection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import ProjectGallery from "@/components/sections/ProjectGallery";
import TestimonialSlider from "@/components/sections/TestimonialSlider";
import CTASection from "@/components/sections/CTASection";
import StatsBar from "@/components/sections/StatsBar";
import { landworksServices, outdoorLivingServices } from "@/lib/data/services";
import { getFeaturedProjects } from "@/lib/data/projects";
import { testimonials } from "@/lib/data/testimonials";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "KOEN | Premium Landworks & Outdoor Living — Charlotte, NC",
  description:
    "KOEN delivers elite land clearing, site work, excavation, and luxury outdoor living construction across Charlotte, NC and surrounding areas. Request a free estimate.",
};

const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "15+", label: "Years of Experience" },
  { value: "8", label: "Counties Served" },
  { value: "100%", label: "Client Satisfaction" },
];

const credentials = [
  "Licensed & Insured",
  "GPS-Guided Equipment",
  "Design-Build Capability",
  "Free Estimates",
];

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const featuredLandworks = landworksServices.slice(0, 6);
  const featuredOutdoor = outdoorLivingServices.slice(0, 6);

  return (
    <>
      {/* HERO */}
      <Hero
        overline="Charlotte, NC · Landworks · Outdoor Living"
        headline={`The Ground Beneath.<br /><span style="color:#C8A96E">The Life Above.</span>`}
        subheadline="KOEN delivers elite land clearing, site development, and luxury outdoor living construction — two specialized divisions, one uncompromising standard."
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "Explore Services", href: "#divisions" }}
        scrollIndicator={true}
        variant="home"
        minHeight="100svh"
      />

      {/* STATS */}
      <StatsBar stats={stats} />

      {/* DIVISIONS */}
      <div id="divisions">
        <DivisionsSection />
      </div>

      {/* TRUST BAR */}
      <section className="bg-koen-charcoal border-y border-white/5 py-8">
        <div className="container-wide">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            {credentials.map((cred) => (
              <div
                key={cred}
                className="flex items-center gap-2.5 text-sm text-koen-silver"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <CheckCircle className="w-4 h-4 text-koen-gold flex-shrink-0" />
                {cred}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LANDWORKS SERVICES */}
      <section className="section-padding" style={{ backgroundColor: "#0A0A0A" }}>
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Division I
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                KOEN Landworks
              </h2>
              <p
                className="text-base text-koen-ash mt-3 max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Heavy equipment. Precision execution. We build the foundation for everything.
              </p>
            </div>
            <Link
              href="/landworks"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 whitespace-nowrap"
              style={{ fontFamily: "var(--font-body)" }}
            >
              All Landworks Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ServicesGrid services={featuredLandworks} division="landworks" columns={3} />
        </div>
      </section>

      {/* OUTDOOR LIVING SERVICES */}
      <section className="section-padding" style={{ backgroundColor: "#111111" }}>
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: "#C8A96E", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Division II
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                KOEN Outdoor Living
              </h2>
              <p
                className="text-base text-koen-ash mt-3 max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Luxury design. Exceptional craftsmanship. We create the spaces you live in.
              </p>
            </div>
            <Link
              href="/outdoor-living"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 whitespace-nowrap"
              style={{ fontFamily: "var(--font-body)" }}
            >
              All Outdoor Living Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ServicesGrid services={featuredOutdoor} division="outdoor-living" columns={3} />
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section-padding bg-koen-black">
        <div className="container-wide">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Our Work
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 whitespace-nowrap"
              style={{ fontFamily: "var(--font-body)" }}
            >
              View All Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <ProjectGallery projects={featuredProjects} showFilter={false} />
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding bg-koen-charcoal border-t border-white/5">
        <div className="container-narrow">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Client Stories
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              What Our Clients Say
            </h2>
          </div>
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </section>

      {/* ABOUT BAND */}
      <section className="section-padding bg-koen-black border-t border-white/5">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  About KOEN
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Two Divisions.<br />
                <span className="text-gradient-gold">One Company.</span><br />
                Zero Compromise.
              </h2>
              <p
                className="text-base text-koen-ash leading-relaxed mb-6 max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                KOEN was built on a simple belief: the people who build the land should also be capable of making it beautiful. Our Landworks division handles the heavy work — clearing, grading, excavating, and building the infrastructure that makes development possible. Our Outdoor Living division transforms that foundation into spaces of genuine luxury.
              </p>
              <p
                className="text-base text-koen-ash leading-relaxed mb-10 max-w-lg"
                style={{ fontFamily: "var(--font-body)" }}
              >
                What makes KOEN different is the ability to deliver both — seamlessly, under one roof, with one point of accountability.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-koen-gold-light transition-all duration-300 hover:scale-105"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Service Areas Preview */}
            <div className="bg-koen-charcoal border border-white/5 p-8">
              <h3
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-6"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Service Areas
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  "Charlotte, NC",
                  "Mooresville, NC",
                  "Lake Norman, NC",
                  "Huntersville, NC",
                  "Davidson, NC",
                  "Statesville, NC",
                  "Concord, NC",
                  "Cornelius, NC",
                ].map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2 text-sm text-koen-silver/70"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <div className="w-1 h-1 rounded-full bg-koen-gold flex-shrink-0" />
                    {area}
                  </div>
                ))}
              </div>
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-koen-gold/70 hover:text-koen-gold transition-colors duration-300 border-t border-white/5 pt-5 w-full"
                style={{ fontFamily: "var(--font-body)" }}
              >
                View All Service Areas
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <CTASection
        headline="Your Project Starts Here."
        subtext="Whether you're clearing land or designing your dream outdoor space, KOEN has the expertise and equipment to deliver. Request your free estimate today."
        primaryCTA={{ label: "Request Free Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
