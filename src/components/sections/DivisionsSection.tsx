"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const divisions = [
  {
    id: "landworks",
    label: "Division I",
    name: "KOEN Landworks",
    tagline: "Built to Move Earth.",
    description:
      "Precision land clearing, site work, excavation, grading, drainage, and heavy construction. We prepare the ground for everything that follows.",
    services: [
      "Land Clearing",
      "Site Work & Excavation",
      "Forestry Mulching",
      "Grading & Drainage",
      "Pond Installations",
      "Concrete & Roads",
    ],
    href: "/landworks",
    cta: "Explore Landworks",
    bg: "linear-gradient(135deg, #0F1A12 0%, #1C2B1F 60%, #0A0A0A 100%)",
    accent: "#4A7C59",
    accentLight: "#6B9B7A",
    pattern: "earth",
  },
  {
    id: "outdoor",
    label: "Division II",
    name: "KOEN Outdoor Living",
    tagline: "Designed to Inspire.",
    description:
      "Luxury outdoor living design and construction — paver patios, pools, fireplaces, decks, and complete outdoor room creation.",
    services: [
      "Paver Patios & Hardscape",
      "Fiberglass Pools",
      "Decks & Structures",
      "Fireplaces & Fire Pits",
      "Custom Concrete",
      "Outdoor Design-Build",
    ],
    href: "/outdoor-living",
    cta: "Explore Outdoor Living",
    bg: "linear-gradient(135deg, #0A0805 0%, #2E2318 60%, #0A0A0A 100%)",
    accent: "#C8A96E",
    accentLight: "#E5C98A",
    pattern: "stone",
  },
];

export default function DivisionsSection() {
  return (
    <section className="bg-koen-black">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen lg:min-h-[90vh]">
        {divisions.map((div, i) => (
          <motion.div
            key={div.id}
            className="relative overflow-hidden flex flex-col justify-end group cursor-pointer"
            style={{ background: div.bg, minHeight: "50vh" }}
            initial={{ opacity: 0, x: i === 0 ? -60 : 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
          >
            {/* Pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.04] transition-opacity duration-700 group-hover:opacity-[0.07]"
              style={{
                backgroundImage:
                  div.pattern === "earth"
                    ? `repeating-linear-gradient(0deg, transparent, transparent 20px, ${div.accent}88 20px, ${div.accent}88 21px),
                       repeating-linear-gradient(90deg, transparent, transparent 20px, ${div.accent}44 20px, ${div.accent}44 21px)`
                    : `radial-gradient(circle, ${div.accent}44 1px, transparent 1px)`,
                backgroundSize: div.pattern === "earth" ? "auto" : "24px 24px",
              }}
            />

            {/* Hover glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
              style={{
                background: `radial-gradient(ellipse 60% 50% at 50% 100%, ${div.accent}20 0%, transparent 70%)`,
              }}
            />

            {/* Content */}
            <div className="relative z-10 p-10 lg:p-14 xl:p-16">
              <div className="mb-8">
                <span
                  className="text-xs tracking-widest uppercase font-semibold mb-3 block"
                  style={{ color: div.accentLight, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  {div.label}
                </span>
                <h2
                  className="text-4xl lg:text-5xl xl:text-6xl font-display font-bold text-koen-white leading-tight mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {div.name}
                </h2>
                <p
                  className="text-2xl lg:text-3xl font-display font-light italic mb-5"
                  style={{ color: div.accent, fontFamily: "var(--font-display)" }}
                >
                  {div.tagline}
                </p>
                <p
                  className="text-sm text-koen-ash leading-relaxed max-w-sm mb-8"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {div.description}
                </p>

                {/* Services list */}
                <div className="grid grid-cols-2 gap-y-2 gap-x-4 mb-8">
                  {div.services.map((service) => (
                    <div key={service} className="flex items-center gap-2">
                      <div
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ backgroundColor: div.accent }}
                      />
                      <span
                        className="text-xs text-koen-silver/70"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {service}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Divider */}
                <div
                  className="w-12 h-px mb-8"
                  style={{
                    background: `linear-gradient(to right, ${div.accent}, transparent)`,
                  }}
                />
              </div>

              <Link
                href={div.href}
                className="inline-flex items-center gap-3 text-koen-black text-sm font-semibold tracking-widest uppercase px-7 py-4 transition-all duration-300 hover:scale-105 active:scale-100 group/btn"
                style={{ backgroundColor: div.accent, fontFamily: "var(--font-body)" }}
              >
                {div.cta}
                <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>

            {/* Bottom gradient */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: `linear-gradient(to top, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.2) 50%, transparent 100%)`,
              }}
            />

            {/* Vertical divider (desktop only, right panel) */}
            {i === 0 && (
              <div className="hidden lg:block absolute top-0 right-0 bottom-0 w-px bg-white/5" />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
