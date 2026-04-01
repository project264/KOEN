"use client";

import { motion } from "framer-motion";

interface Stat {
  value: string;
  label: string;
}

interface StatsBarProps {
  stats: Stat[];
  division?: "landworks" | "outdoor-living";
}

export default function StatsBar({ stats, division }: StatsBarProps) {
  const accentColor = division === "landworks" ? "#4A7C59" : "#C8A96E";

  return (
    <div className="bg-koen-charcoal border-y border-white/5">
      <div className="container-wide">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="py-10 px-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <div
                className="text-4xl md:text-5xl font-display font-bold mb-2"
                style={{ color: accentColor, fontFamily: "var(--font-display)" }}
              >
                {stat.value}
              </div>
              <div
                className="text-xs text-koen-ash tracking-widest uppercase font-semibold"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
