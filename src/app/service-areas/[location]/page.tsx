import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { serviceAreas, getAreaBySlug } from "@/lib/data/locations";
import { landworksServices, outdoorLivingServices } from "@/lib/data/services";
import CTASection from "@/components/sections/CTASection";
import ServicesGrid from "@/components/sections/ServicesGrid";
import { MapPin, ArrowLeft, CheckCircle, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ location: string }>;
}

export async function generateStaticParams() {
  return serviceAreas.map((a) => ({ location: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { location: slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) return { title: "Location Not Found" };
  return {
    title: `${area.city}, ${area.stateAbbr} | KOEN Service Area`,
    description: area.metaDescription,
  };
}

export default async function LocationPage({ params }: Props) {
  const { location: slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) notFound();

  const hasLandworks = area.servicesOffered.includes("landworks");
  const hasOutdoor = area.servicesOffered.includes("outdoor-living");
  const featuredLandworks = landworksServices.slice(0, 6);
  const featuredOutdoor = outdoorLivingServices.slice(0, 6);

  const nearbyAreas = area.nearbyAreas
    .map((slug) => serviceAreas.find((a) => a.slug === slug))
    .filter(Boolean);

  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-20 min-h-[65vh] flex items-end"
        style={{
          background: "linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%)",
        }}
      >
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `radial-gradient(circle, #C8A96E88 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }} />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-koen-black to-transparent" />

        <div className="container-default relative z-10">
          <Link
            href="/service-areas"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-koen-ash hover:text-koen-gold transition-colors duration-300 mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Service Areas
          </Link>

          <div className="flex items-center gap-2 text-koen-gold/70 mb-4">
            <MapPin className="w-4 h-4" />
            <span className="text-sm" style={{ fontFamily: "var(--font-body)" }}>{area.state}</span>
          </div>

          <h1
            className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-koen-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {area.city}
          </h1>

          <div className="flex flex-wrap gap-3 mb-6">
            {area.servicesOffered.map((div) => (
              <span
                key={div}
                className="text-xs tracking-widest uppercase font-semibold px-3 py-1.5 border"
                style={{
                  color: div === "landworks" ? "#4A7C59" : "#C8A96E",
                  borderColor: div === "landworks" ? "rgba(74,124,89,0.5)" : "rgba(200,169,110,0.5)",
                  backgroundColor: div === "landworks" ? "rgba(74,124,89,0.1)" : "rgba(200,169,110,0.1)",
                  fontFamily: "var(--font-body)",
                }}
              >
                KOEN {div === "landworks" ? "Landworks" : "Outdoor Living"}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About This Location */}
      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  KOEN in {area.city}
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl font-display font-bold text-koen-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Serving {area.city}, {area.stateAbbr} with Premium Landworks & Outdoor Living
              </h2>

              <p
                className="text-base text-koen-ash leading-relaxed mb-6"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {area.description}
              </p>

              <p
                className="text-base text-koen-ash leading-relaxed"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Whether you need land cleared for new construction, a site developed for commercial use, or a luxury outdoor living space designed and built around your home, KOEN brings the same level of professionalism and quality to {area.city} that we deliver across the entire Charlotte metro.
              </p>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-koen-charcoal border border-white/5 p-8 sticky top-28">
                <h3
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-6"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Available in {area.city}
                </h3>
                <div className="space-y-2 mb-6">
                  {area.servicesOffered.map((div) => (
                    <div key={div} className="flex items-center gap-2 text-sm text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                      <CheckCircle className="w-4 h-4 text-koen-gold flex-shrink-0" />
                      KOEN {div === "landworks" ? "Landworks" : "Outdoor Living"}
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-sm text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                    <CheckCircle className="w-4 h-4 text-koen-gold flex-shrink-0" />
                    Free On-Site Estimates
                  </div>
                  <div className="flex items-center gap-2 text-sm text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                    <CheckCircle className="w-4 h-4 text-koen-gold flex-shrink-0" />
                    Licensed & Insured
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase px-6 py-3.5 w-full hover:bg-koen-gold-light transition-all duration-300"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Request Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>

                {nearbyAreas.length > 0 && (
                  <div className="mt-6 pt-6 border-t border-white/5">
                    <p className="text-xs text-koen-ash/60 mb-3" style={{ fontFamily: "var(--font-body)" }}>Nearby Service Areas</p>
                    <div className="space-y-1.5">
                      {nearbyAreas.map((nearby) => nearby && (
                        <Link
                          key={nearby.slug}
                          href={`/service-areas/${nearby.slug}`}
                          className="flex items-center gap-2 text-sm text-koen-silver hover:text-koen-gold transition-colors duration-300"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          <ArrowRight className="w-3 h-3 text-koen-gold/50" />
                          {nearby.city}, {nearby.stateAbbr}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Available */}
      {hasLandworks && (
        <section className="section-padding bg-koen-charcoal border-t border-white/5">
          <div className="container-default">
            <div className="mb-12">
              <h2
                className="text-3xl font-display font-bold text-koen-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Landworks Services in {area.city}
              </h2>
              <p className="text-sm text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
                Professional land clearing, excavation, and site development serving {area.city} and {area.stateAbbr}.
              </p>
            </div>
            <ServicesGrid services={featuredLandworks} division="landworks" variant="compact" columns={3} />
          </div>
        </section>
      )}

      {hasOutdoor && (
        <section className="section-padding bg-koen-black border-t border-white/5">
          <div className="container-default">
            <div className="mb-12">
              <h2
                className="text-3xl font-display font-bold text-koen-white mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Outdoor Living Services in {area.city}
              </h2>
              <p className="text-sm text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
                Luxury paver patios, pools, and outdoor living design-build serving {area.city}, {area.stateAbbr}.
              </p>
            </div>
            <ServicesGrid services={featuredOutdoor} division="outdoor-living" variant="compact" columns={3} />
          </div>
        </section>
      )}

      <CTASection
        headline={`Start Your ${area.city} Project Today.`}
        subtext={`KOEN serves ${area.city} and surrounding areas. Request a free estimate and we'll visit your site in person.`}
        primaryCTA={{ label: "Request Free Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
