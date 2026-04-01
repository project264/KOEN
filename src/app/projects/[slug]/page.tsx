import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { projects, getProjectBySlug } from "@/lib/data/projects";
import CTASection from "@/components/sections/CTASection";
import { MapPin, Calendar, ArrowLeft, Quote, CheckCircle } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | KOEN Projects`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const isLandworks = project.division === "landworks";
  const accentColor = isLandworks ? "#4A7C59" : "#C8A96E";
  const divisionLabel = isLandworks ? "KOEN Landworks" : "KOEN Outdoor Living";
  const divisionHref = isLandworks ? "/landworks" : "/outdoor-living";

  const relatedProjects = projects
    .filter((p) => p.slug !== slug && p.division === project.division)
    .slice(0, 3);

  return (
    <>
      {/* Header Section */}
      <section
        className="relative pt-36 pb-20 min-h-[60vh] flex items-end"
        style={{
          background: isLandworks
            ? "linear-gradient(135deg, #0F1A12 0%, #1C2B1F 50%, #0A0A0A 100%)"
            : "linear-gradient(135deg, #0A0805 0%, #2E2318 50%, #0A0A0A 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, ${accentColor}88 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-koen-black to-transparent" />

        <div className="container-default relative z-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-koen-ash hover:text-koen-gold transition-colors duration-300 mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Projects
          </Link>

          <span
            className="inline-block text-xs tracking-widest uppercase font-semibold px-3 py-1.5 mb-4 border"
            style={{
              color: accentColor,
              borderColor: `${accentColor}50`,
              backgroundColor: `${accentColor}12`,
              fontFamily: "var(--font-body)",
            }}
          >
            {divisionLabel}
          </span>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-koen-white leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
              <MapPin className="w-4 h-4" style={{ color: accentColor }} />
              {project.location}
            </div>
            <div className="flex items-center gap-2 text-sm text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
              <Calendar className="w-4 h-4" style={{ color: accentColor }} />
              {new Date(project.completedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
            </div>
          </div>
        </div>
      </section>

      {/* Project Content */}
      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {/* Visual placeholder */}
              <div
                className="w-full h-80 mb-10 relative overflow-hidden border border-white/5"
                style={{
                  background: isLandworks
                    ? "linear-gradient(135deg, #1C2B1F, #2A3A2E)"
                    : "linear-gradient(135deg, #2E2318, #1A1410)",
                }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${accentColor}20 0%, transparent 70%)`,
                  }}
                >
                  <span
                    className="text-8xl font-display font-bold opacity-10"
                    style={{ color: accentColor, fontFamily: "var(--font-display)" }}
                  >
                    KOEN
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span
                    className="text-xs tracking-widest uppercase font-semibold px-3 py-1.5"
                    style={{
                      color: accentColor,
                      backgroundColor: "rgba(10,10,10,0.8)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {project.location}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="flex items-center gap-3 mb-6">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: accentColor, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Project Overview
                </span>
              </div>
              <p
                className="text-base text-koen-ash leading-relaxed mb-8"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {project.description}
              </p>

              {/* Testimonial */}
              {project.testimonial && (
                <div
                  className="border-l-2 pl-6 py-2 mb-8"
                  style={{ borderColor: accentColor }}
                >
                  <Quote className="w-5 h-5 mb-3" style={{ color: accentColor }} />
                  <blockquote
                    className="text-lg font-display font-light italic text-koen-white leading-relaxed mb-3"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    &ldquo;{project.testimonial.quote}&rdquo;
                  </blockquote>
                  <cite
                    className="text-sm text-koen-ash not-italic"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    — {project.testimonial.author}
                    {project.testimonial.role && `, ${project.testimonial.role}`}
                  </cite>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-koen-charcoal border border-white/5 p-8 sticky top-28 space-y-8">
                {/* Project Details */}
                <div>
                  <h3
                    className="text-xs tracking-widest uppercase font-semibold mb-4"
                    style={{ color: accentColor, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                  >
                    Project Details
                  </h3>
                  <dl className="space-y-3">
                    <div>
                      <dt className="text-xs text-koen-ash/60 mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Division</dt>
                      <dd className="text-sm text-koen-silver font-medium" style={{ fontFamily: "var(--font-body)" }}>{divisionLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-koen-ash/60 mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Location</dt>
                      <dd className="text-sm text-koen-silver font-medium" style={{ fontFamily: "var(--font-body)" }}>{project.location}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-koen-ash/60 mb-0.5" style={{ fontFamily: "var(--font-body)" }}>Completed</dt>
                      <dd className="text-sm text-koen-silver font-medium" style={{ fontFamily: "var(--font-body)" }}>
                        {new Date(project.completedDate).toLocaleDateString("en-US", { month: "long", year: "numeric" })}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Services */}
                {project.services.length > 0 && (
                  <div>
                    <h3
                      className="text-xs tracking-widest uppercase font-semibold mb-4"
                      style={{ color: accentColor, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                    >
                      Services Performed
                    </h3>
                    <ul className="space-y-2">
                      {project.services.map((svc) => (
                        <li key={svc} className="flex items-center gap-2 text-sm text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                          <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: accentColor }} />
                          {svc.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ")}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-2 text-koen-black text-sm font-semibold tracking-widest uppercase px-6 py-3.5 w-full transition-all duration-300 hover:opacity-90"
                  style={{ backgroundColor: accentColor, fontFamily: "var(--font-body)" }}
                >
                  Start Similar Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="section-padding bg-koen-charcoal border-t border-white/5">
          <div className="container-default">
            <h2
              className="text-3xl font-display font-bold text-koen-white mb-10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              More {divisionLabel} Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((rp) => (
                <Link
                  key={rp.slug}
                  href={`/projects/${rp.slug}`}
                  className="group block bg-koen-graphite border border-white/5 hover:border-white/15 transition-all duration-300 overflow-hidden"
                >
                  <div
                    className="h-40"
                    style={{
                      background: isLandworks
                        ? "linear-gradient(135deg, #1C2B1F, #0F1A12)"
                        : "linear-gradient(135deg, #2E2318, #0A0805)",
                    }}
                  />
                  <div className="p-5">
                    <h3
                      className="text-base font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300 mb-1"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {rp.title}
                    </h3>
                    <p className="text-xs text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>{rp.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        headline="Let's Build Something Exceptional."
        division={project.division}
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
