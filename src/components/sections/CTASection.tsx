"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

interface CTASectionProps {
  overline?: string;
  headline: string;
  subtext?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string; isPhone?: boolean };
  variant?: "dark" | "gold" | "split";
  division?: "landworks" | "outdoor-living";
}

export default function CTASection({
  overline = "Ready to get started?",
  headline,
  subtext,
  primaryCTA = { label: "Request Estimate", href: "/contact" },
  secondaryCTA = { label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true },
  variant = "dark",
  division,
}: CTASectionProps) {
  const accentColor = division === "landworks" ? "#4A7C59" : "#C8A96E";
  const bg =
    variant === "gold"
      ? "bg-koen-gold"
      : variant === "split"
      ? "bg-koen-charcoal"
      : "bg-koen-charcoal";

  return (
    <section className={`${bg} border-t border-b border-white/5`}>
      <div className="container-default py-20 md:py-24">
        <motion.div
          className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center lg:text-left max-w-2xl">
            {overline && (
              <div className="flex items-center justify-center lg:justify-start gap-3 mb-4">
                <div className="divider-gold-left" />
                <span
                  className="text-xs tracking-widest uppercase font-semibold"
                  style={{ color: accentColor, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  {overline}
                </span>
              </div>
            )}
            <h2
              className="text-4xl md:text-5xl font-display font-bold text-koen-white mb-4 leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {headline}
            </h2>
            {subtext && (
              <p
                className="text-base text-koen-ash leading-relaxed max-w-xl"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {subtext}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-4 flex-shrink-0">
            <Link
              href={primaryCTA.href}
              className="inline-flex items-center gap-3 text-koen-black text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:scale-105 active:scale-100 transition-all duration-300 whitespace-nowrap"
              style={{ backgroundColor: accentColor, fontFamily: "var(--font-body)" }}
            >
              {primaryCTA.label}
              <ArrowRight className="w-4 h-4" />
            </Link>
            {secondaryCTA && (
              <a
                href={secondaryCTA.href}
                className="inline-flex items-center gap-3 text-sm font-semibold tracking-widest uppercase px-8 py-4 border border-white/15 text-koen-silver hover:border-koen-gold/50 hover:text-koen-gold transition-all duration-300 whitespace-nowrap"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {secondaryCTA.isPhone && <Phone className="w-4 h-4" />}
                {secondaryCTA.label}
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
