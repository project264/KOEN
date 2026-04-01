"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, ExternalLink } from "lucide-react";
import { Project } from "@/types/content";

interface ProjectGalleryProps {
  projects: Project[];
  showFilter?: boolean;
  limit?: number;
}

const projectColors: Record<string, { bg: string; accent: string; label: string }> = {
  landworks: {
    bg: "linear-gradient(135deg, #1C2B1F 0%, #2A3A2E 100%)",
    accent: "#4A7C59",
    label: "Landworks",
  },
  "outdoor-living": {
    bg: "linear-gradient(135deg, #2E2318 0%, #1A1410 100%)",
    accent: "#C8A96E",
    label: "Outdoor Living",
  },
};

export default function ProjectGallery({ projects, showFilter = true, limit }: ProjectGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<"all" | "landworks" | "outdoor-living">("all");

  const filtered =
    activeFilter === "all" ? projects : projects.filter((p) => p.division === activeFilter);

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilter && (
        <div className="flex items-center gap-3 mb-10 flex-wrap">
          {(["all", "landworks", "outdoor-living"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className="text-xs tracking-widest uppercase font-semibold px-5 py-2.5 border transition-all duration-300"
              style={{
                fontFamily: "var(--font-body)",
                borderColor: activeFilter === filter ? "#C8A96E" : "rgba(255,255,255,0.1)",
                color: activeFilter === filter ? "#C8A96E" : "#6B6B6B",
                backgroundColor: activeFilter === filter ? "rgba(200,169,110,0.08)" : "transparent",
              }}
            >
              {filter === "all" ? "All Projects" : filter === "landworks" ? "Landworks" : "Outdoor Living"}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence mode="popLayout">
          {displayed.map((project) => {
            const colors = projectColors[project.division];
            return (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block h-full bg-koen-charcoal border border-white/5 hover:border-white/15 transition-all duration-500 overflow-hidden"
                >
                  {/* Project image placeholder with gradient */}
                  <div
                    className="relative h-52 overflow-hidden"
                    style={{ background: colors.bg }}
                  >
                    <div
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage: `radial-gradient(circle, ${colors.accent}88 1px, transparent 1px)`,
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        background: `radial-gradient(ellipse 60% 60% at 50% 100%, ${colors.accent}25 0%, transparent 70%)`,
                      }}
                    >
                      <span
                        className="text-6xl font-display font-bold opacity-10 select-none"
                        style={{ color: colors.accent, fontFamily: "var(--font-display)" }}
                      >
                        KOEN
                      </span>
                    </div>

                    {/* Division badge */}
                    <div className="absolute top-4 left-4">
                      <span
                        className="text-[10px] tracking-widest uppercase font-semibold px-2.5 py-1 border"
                        style={{
                          color: colors.accent,
                          borderColor: `${colors.accent}50`,
                          backgroundColor: "rgba(10,10,10,0.7)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        {colors.label}
                      </span>
                    </div>

                    {/* View button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                      <div
                        className="flex items-center gap-2 text-xs tracking-widest uppercase font-semibold px-5 py-2.5 border"
                        style={{
                          color: colors.accent,
                          borderColor: colors.accent,
                          backgroundColor: "rgba(10,10,10,0.8)",
                          fontFamily: "var(--font-body)",
                        }}
                      >
                        <ExternalLink className="w-3 h-3" />
                        View Project
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3
                        className="text-lg font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300 leading-snug"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {project.title}
                      </h3>
                      <ArrowRight
                        className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 mt-1"
                        style={{ color: colors.accent }}
                      />
                    </div>

                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="w-3 h-3 flex-shrink-0" style={{ color: colors.accent }} />
                      <span
                        className="text-xs text-koen-ash"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {project.location}
                      </span>
                    </div>

                    <p
                      className="text-sm text-koen-ash/70 leading-relaxed line-clamp-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {project.description}
                    </p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
