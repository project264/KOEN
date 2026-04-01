"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroProps {
  overline?: string;
  headline: string;
  subheadline?: string;
  primaryCTA?: { label: string; href: string };
  secondaryCTA?: { label: string; href: string };
  scrollIndicator?: boolean;
  variant?: "home" | "landworks" | "outdoor" | "page";
  bgColor?: string;
  minHeight?: string;
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export default function Hero({
  overline,
  headline,
  subheadline,
  primaryCTA,
  secondaryCTA,
  scrollIndicator = true,
  variant = "home",
  bgColor,
  minHeight = "100vh",
}: HeroProps) {
  const accentColor =
    variant === "landworks"
      ? "#4A7C59"
      : variant === "outdoor"
      ? "#C8A96E"
      : "#C8A96E";

  const bgImage =
    variant === "landworks"
      ? "linear-gradient(135deg, #0F1A12 0%, #1C2B1F 40%, #0A0A0A 100%)"
      : variant === "outdoor"
      ? "linear-gradient(135deg, #0A0805 0%, #2E2318 40%, #0A0A0A 100%)"
      : bgColor
      ? bgColor
      : "linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%)";

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight, background: bgImage }}
    >
      {/* Geometric pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 40px,
            rgba(200,169,110,1) 40px,
            rgba(200,169,110,1) 41px
          )`,
        }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 50% 100%, ${accentColor}15 0%, transparent 70%)`,
        }}
      />

      {/* Gradient bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-koen-black to-transparent pointer-events-none" />

      {/* Content */}
      <div className={cn("container-wide relative z-10 py-32 text-center", "lg:text-center")}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          {overline && (
            <motion.div variants={itemVariants} className="flex items-center justify-center gap-4 mb-6">
              <div className="divider-gold" />
              <span
                className="text-xs tracking-widest-xl uppercase font-semibold"
                style={{ color: accentColor, fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
              >
                {overline}
              </span>
              <div className="divider-gold" />
            </motion.div>
          )}

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.02] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
            dangerouslySetInnerHTML={{ __html: headline }}
          />

          {subheadline && (
            <motion.p
              variants={itemVariants}
              className="text-base md:text-lg text-koen-ash max-w-2xl mx-auto leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {subheadline}
            </motion.p>
          )}

          {(primaryCTA || secondaryCTA) && (
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              {primaryCTA && (
                <Link
                  href={primaryCTA.href}
                  className="inline-flex items-center gap-3 text-koen-black text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:scale-105 active:scale-100 transition-all duration-300"
                  style={{ backgroundColor: accentColor, fontFamily: "var(--font-body)" }}
                >
                  {primaryCTA.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {secondaryCTA && (
                <Link
                  href={secondaryCTA.href}
                  className="inline-flex items-center gap-3 text-sm font-semibold tracking-widest uppercase px-8 py-4 transition-all duration-300 hover:scale-105 active:scale-100"
                  style={{
                    border: `1px solid ${accentColor}60`,
                    color: accentColor,
                    fontFamily: "var(--font-body)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = accentColor;
                    (e.currentTarget as HTMLElement).style.color = "#0A0A0A";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                    (e.currentTarget as HTMLElement).style.color = accentColor;
                  }}
                >
                  {secondaryCTA.label}
                </Link>
              )}
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      {scrollIndicator && (
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <span
            className="text-[10px] tracking-widest uppercase text-koen-ash/60"
            style={{ fontFamily: "var(--font-body)" }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4 text-koen-gold/50" />
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}
