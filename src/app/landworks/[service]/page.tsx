import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import CTASection from "@/components/sections/CTASection";
import { landworksServices, getServiceBySlug } from "@/lib/data/services";
import { CheckCircle, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ service: string }>;
}

export async function generateStaticParams() {
  return landworksServices.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug, "landworks");
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | KOEN Landworks`,
    description: service.metaDescription,
  };
}

export default async function LandworksServicePage({ params }: Props) {
  const { service: slug } = await params;
  const service = getServiceBySlug(slug, "landworks");
  if (!service) notFound();

  const relatedServices = landworksServices
    .filter((s) => s.slug !== slug)
    .slice(0, 3);

  return (
    <>
      <Hero
        overline={`KOEN Landworks · ${service.title}`}
        headline={`<span style="color:#F8F8F6">${service.title}</span>`}
        subheadline={service.shortDescription}
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "All Services", href: "/landworks" }}
        variant="landworks"
        minHeight="75vh"
        scrollIndicator={false}
      />

      {/* Service Detail */}
      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: "#4A7C59", fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  KOEN Landworks
                </span>
              </div>

              <h2
                className="text-3xl md:text-4xl font-display font-bold text-koen-white mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Professional {service.title} Services
              </h2>

              <div
                className="text-base text-koen-ash leading-relaxed space-y-4 mb-10"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <p>{service.fullDescription}</p>
                <p>
                  KOEN Landworks operates with GPS-guided equipment and professionally trained operators to deliver accurate, efficient results on every project. We handle projects of all sizes — from residential lots to large commercial sites — with the same commitment to quality and transparency.
                </p>
              </div>

              {/* Features */}
              <div className="bg-koen-charcoal border border-white/5 p-8">
                <h3
                  className="text-xl font-display font-semibold text-koen-white mb-6"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  What&rsquo;s Included
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "#4A7C59" }} />
                      <span
                        className="text-sm text-koen-silver leading-snug"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* CTA Card */}
              <div className="bg-koen-charcoal border border-white/5 p-8 sticky top-28">
                <h3
                  className="text-xl font-display font-semibold text-koen-white mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Request an Estimate
                </h3>
                <p
                  className="text-sm text-koen-ash mb-6 leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Get a free, on-site estimate for your {service.title.toLowerCase()} project. We assess every site in person before pricing.
                </p>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 text-koen-black text-sm font-semibold tracking-widest uppercase px-6 py-3.5 w-full hover:opacity-90 transition-opacity duration-300"
                  style={{ backgroundColor: "#4A7C59", fontFamily: "var(--font-body)" }}
                >
                  Get Free Estimate
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="tel:+17045551234"
                  className="flex items-center justify-center gap-2 text-sm font-semibold tracking-widest uppercase px-6 py-3.5 w-full mt-3 border border-white/10 text-koen-silver hover:border-koen-gold/40 hover:text-koen-gold transition-all duration-300"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  (704) 555-1234
                </a>

                <div className="mt-6 pt-6 border-t border-white/5 space-y-2">
                  {["Licensed & Fully Insured", "Free On-Site Estimates", "GPS-Guided Equipment", "Serving Charlotte Metro"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-xs text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
                      <CheckCircle className="w-3 h-3 text-koen-gold flex-shrink-0" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="section-padding bg-koen-charcoal border-t border-white/5">
        <div className="container-default">
          <div className="mb-12">
            <h2
              className="text-3xl font-display font-bold text-koen-white"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Related Services
            </h2>
          </div>
          <ServicesGrid services={relatedServices} division="landworks" variant="compact" columns={3} />
        </div>
      </section>

      <CTASection
        headline="Ready to Start Your Project?"
        division="landworks"
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
