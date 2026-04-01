import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import CTASection from "@/components/sections/CTASection";
import { serviceAreas } from "@/lib/data/locations";
import { MapPin, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Service Areas | KOEN — Charlotte, NC Metro",
  description:
    "KOEN serves Charlotte, Mooresville, Lake Norman, Huntersville, Davidson, Statesville, Concord, Cornelius, and surrounding areas with premium land clearing and outdoor living services.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <Hero
        overline="Where We Work"
        headline={`Serving the<br /><span style="color:#C8A96E">Charlotte Metro</span><br />& Beyond.`}
        subheadline="KOEN Landworks and Outdoor Living serves the greater Charlotte, NC region — from Cabarrus County to Iredell County and everywhere in between."
        variant="home"
        minHeight="65vh"
        scrollIndicator={false}
      />

      <section className="section-padding bg-koen-black">
        <div className="container-wide">
          <div className="text-center mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                Service Locations
              </span>
              <div className="divider-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Our Service Areas
            </h2>
            <p
              className="text-base text-koen-ash max-w-xl mx-auto"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Don&rsquo;t see your area listed? Contact us — we regularly travel outside our primary service areas for the right project.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {serviceAreas.map((area, i) => (
              <Link
                key={area.slug}
                href={`/service-areas/${area.slug}`}
                className="group block bg-koen-charcoal border border-white/5 hover:border-koen-gold/25 transition-all duration-400 p-7"
              >
                {/* Top accent */}
                <div className="w-0 h-0.5 bg-koen-gold group-hover:w-full transition-all duration-500 mb-5" />

                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-4 h-4 flex-shrink-0 mt-1 text-koen-gold" />
                  <div>
                    <h3
                      className="text-xl font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {area.city}
                    </h3>
                    <p
                      className="text-xs text-koen-ash mt-0.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {area.state}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-5">
                  {area.servicesOffered.map((div) => (
                    <span
                      key={div}
                      className="text-[10px] tracking-widest uppercase font-semibold px-2 py-1 border"
                      style={{
                        color: div === "landworks" ? "#4A7C59" : "#C8A96E",
                        borderColor: div === "landworks" ? "rgba(74,124,89,0.4)" : "rgba(200,169,110,0.4)",
                        backgroundColor: div === "landworks" ? "rgba(74,124,89,0.08)" : "rgba(200,169,110,0.08)",
                        fontFamily: "var(--font-body)",
                      }}
                    >
                      {div === "landworks" ? "Landworks" : "Outdoor Living"}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: "rgba(200,169,110,0.6)", fontFamily: "var(--font-body)" }}
                >
                  View Details
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </Link>
            ))}
          </div>

          {/* Coverage note */}
          <div className="mt-12 bg-koen-charcoal border border-white/5 p-8 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3
                className="text-xl font-display font-semibold text-koen-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Not Sure If We Serve Your Area?
              </h3>
              <p
                className="text-sm text-koen-ash"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Contact us with your location. We frequently work outside our primary service area for the right project.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase px-7 py-3.5 hover:bg-koen-gold-light transition-all duration-300 whitespace-nowrap"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <CTASection
        headline="Your Project, Your Location."
        subtext="Get a free estimate for your property. We'll visit the site, assess the work, and deliver a complete proposal."
        primaryCTA={{ label: "Request Free Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
