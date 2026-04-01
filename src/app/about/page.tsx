import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import CTASection from "@/components/sections/CTASection";
import { ArrowRight, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About KOEN | Premium Landworks & Outdoor Living",
  description:
    "Learn about KOEN — the story behind two elite divisions serving Charlotte, NC with land clearing, site work, and luxury outdoor living construction.",
};

const values = [
  {
    title: "Accountability",
    description:
      "One team, one point of contact, one standard. We own our work completely — from the first estimate to the final walkthrough.",
  },
  {
    title: "Precision",
    description:
      "GPS-guided equipment, detailed project planning, and experienced operators deliver accuracy that manual methods can't match.",
  },
  {
    title: "Transparency",
    description:
      "Clear scopes of work, honest timelines, and detailed pricing before you commit. No surprises, ever.",
  },
  {
    title: "Craftsmanship",
    description:
      "Whether we're moving a mountain of dirt or laying a single paver, the standard is the same — it's done right.",
  },
];

const timeline = [
  { year: "2009", title: "KOEN Founded", desc: "Started as a grading and site work operation serving residential clients in the Charlotte area." },
  { year: "2013", title: "Landworks Division", desc: "Formalized the KOEN Landworks division with expanded equipment fleet and crew capacity." },
  { year: "2017", title: "Outdoor Living Division", desc: "Launched KOEN Outdoor Living to serve growing demand for premium outdoor construction." },
  { year: "2020", title: "GPS Integration", desc: "Adopted GPS-guided grade control across our earthwork fleet for unmatched precision." },
  { year: "2024", title: "Expanded Coverage", desc: "Extended service area to 8+ counties across the greater Charlotte metro region." },
];

export default function AboutPage() {
  return (
    <>
      <Hero
        overline="About KOEN"
        headline={`Built Different.<br /><span style="color:#C8A96E">Built to Last.</span>`}
        subheadline="KOEN was founded on the belief that land preparation and outdoor construction are not separate businesses — they are two halves of the same commitment to quality."
        variant="home"
        minHeight="70vh"
        scrollIndicator={false}
      />

      {/* STORY */}
      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Our Story
                </span>
              </div>
              <h2
                className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight mb-8"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Two Divisions.<br />
                <span className="text-gradient-gold">One Company.</span><br />
                Zero Compromise.
              </h2>
              <div className="space-y-5">
                {[
                  "KOEN was built on a simple premise: the people who prepare the land should also be capable of making it beautiful. Not as separate companies, not as fragmented subcontractors — but as one team with one standard of accountability.",
                  "Our Landworks division handles the heavy work that most companies won't touch. Land clearing, mass excavation, GPS-guided grading, drainage engineering, pond construction, and full site development — we've built the team and the equipment fleet to handle projects of any scale.",
                  "Our Outdoor Living division brings the same operational discipline to a completely different application: creating luxury outdoor spaces that enhance property value and enrich daily life. Paver patios, fiberglass pools, fireplaces, decks, and complete outdoor rooms — designed and built in-house.",
                  "What makes KOEN unique is the ability to deliver both — and increasingly, the most compelling projects are the ones where both divisions work together to transform a property from raw land to finished outdoor living space.",
                ].map((para, i) => (
                  <p key={i} className="text-base text-koen-ash leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <h3
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-8"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Company Timeline
              </h3>
              <div className="relative">
                <div className="absolute left-8 top-0 bottom-0 w-px bg-white/8" />
                <div className="space-y-0">
                  {timeline.map((item, i) => (
                    <div key={item.year} className="flex gap-8 relative">
                      <div className="flex-shrink-0 w-16 text-right">
                        <span
                          className="text-sm font-semibold text-koen-gold"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {item.year}
                        </span>
                      </div>
                      <div className="relative pb-8">
                        <div
                          className="absolute -left-[19px] top-1.5 w-3 h-3 border-2 border-koen-gold bg-koen-black rounded-full"
                        />
                        <h4
                          className="text-base font-display font-semibold text-koen-white mb-1"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {item.title}
                        </h4>
                        <p
                          className="text-sm text-koen-ash leading-relaxed"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section-padding bg-koen-charcoal border-t border-white/5">
        <div className="container-default">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                What We Stand For
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-koen-graphite border border-white/5 p-8">
                <div className="w-8 h-0.5 bg-koen-gold mb-6" />
                <h3
                  className="text-xl font-display font-semibold text-koen-white mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {value.title}
                </h3>
                <p
                  className="text-sm text-koen-ash leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREDENTIALS */}
      <section className="section-padding bg-koen-black border-t border-white/5">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Credentials & Capabilities
                </span>
              </div>
              <h2
                className="text-4xl font-display font-bold text-koen-white mb-8"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Why Clients Choose KOEN
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  "Licensed General Contractor",
                  "Fully Insured Operations",
                  "GPS-Guided Equipment Fleet",
                  "Design-Build Capability",
                  "In-House Crews — No Subs",
                  "Free On-Site Estimates",
                  "8+ Counties Served",
                  "15+ Years in Business",
                  "500+ Projects Completed",
                  "5-Star Rated Service",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                    <CheckCircle className="w-4 h-4 text-koen-gold flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-koen-charcoal border border-white/5 p-10">
              <blockquote
                className="text-2xl font-display font-light italic text-koen-white leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &ldquo;We don&rsquo;t build for the estimate. We build for the property — and the relationship that comes after.&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-koen-gold/20 border border-koen-gold/30 flex items-center justify-center">
                  <span className="text-koen-gold font-display font-bold text-lg" style={{ fontFamily: "var(--font-display)" }}>K</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-koen-white" style={{ fontFamily: "var(--font-body)" }}>The KOEN Team</p>
                  <p className="text-xs text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>Charlotte, NC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        headline="Work With a Team That Delivers."
        subtext="Request a free estimate and experience the KOEN standard from the first conversation."
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
