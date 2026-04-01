"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Service } from "@/types/content";
import { cn } from "@/lib/utils";

interface ServicesGridProps {
  services: Service[];
  division?: "landworks" | "outdoor-living";
  variant?: "default" | "compact" | "featured";
  showDivisionBadge?: boolean;
  columns?: 2 | 3 | 4;
}

export default function ServicesGrid({
  services,
  division,
  variant = "default",
  showDivisionBadge = false,
  columns = 3,
}: ServicesGridProps) {
  const gridCols =
    columns === 2
      ? "sm:grid-cols-2"
      : columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : "sm:grid-cols-2 lg:grid-cols-3";

  const filtered = division ? services.filter((s) => s.division === division) : services;
  const accentColor = division === "landworks" ? "#4A7C59" : division === "outdoor-living" ? "#C8A96E" : "#C8A96E";
  const basePath = division === "landworks" ? "/landworks" : division === "outdoor-living" ? "/outdoor-living" : "";

  return (
    <div className={cn("grid grid-cols-1 gap-6", gridCols)}>
      {filtered.map((service, i) => {
        const href = `${basePath || (service.division === "landworks" ? "/landworks" : "/outdoor-living")}/${service.slug}`;
        const serviceAccent = service.division === "landworks" ? "#4A7C59" : "#C8A96E";

        return (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.06 }}
          >
            <Link
              href={href}
              className="group block h-full bg-koen-charcoal border border-white/5 hover:border-koen-gold/25 transition-all duration-500 overflow-hidden"
            >
              {/* Top accent bar */}
              <div
                className="h-0.5 w-0 group-hover:w-full transition-all duration-500"
                style={{ backgroundColor: serviceAccent }}
              />

              <div className="p-6 lg:p-8">
                {showDivisionBadge && (
                  <span
                    className="inline-block text-[10px] tracking-widest uppercase font-semibold px-2.5 py-1 mb-4 border"
                    style={{
                      color: serviceAccent,
                      borderColor: `${serviceAccent}40`,
                      backgroundColor: `${serviceAccent}10`,
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {service.division === "landworks" ? "Landworks" : "Outdoor Living"}
                  </span>
                )}

                <div className="flex items-start justify-between gap-4 mb-4">
                  <h3
                    className="text-xl font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300 leading-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {service.title}
                  </h3>
                  <ArrowRight
                    className="w-5 h-5 flex-shrink-0 translate-x-0 opacity-0 group-hover:translate-x-1 group-hover:opacity-100 transition-all duration-300 mt-1"
                    style={{ color: serviceAccent }}
                  />
                </div>

                <p
                  className="text-sm text-koen-ash leading-relaxed mb-6"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {service.shortDescription}
                </p>

                {variant !== "compact" && service.features.length > 0 && (
                  <ul className="space-y-1.5">
                    {service.features.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-xs text-koen-silver/60"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        <div
                          className="w-1 h-1 rounded-full flex-shrink-0"
                          style={{ backgroundColor: serviceAccent }}
                        />
                        {feature}
                      </li>
                    ))}
                  </ul>
                )}

                <div
                  className="mt-6 pt-5 border-t flex items-center gap-2 text-xs font-semibold tracking-wider uppercase"
                  style={{
                    borderColor: "rgba(255,255,255,0.06)",
                    color: serviceAccent,
                    fontFamily: "var(--font-body)",
                  }}
                >
                  Learn More
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
