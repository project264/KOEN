"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { Testimonial } from "@/types/content";

interface TestimonialSliderProps {
  testimonials: Testimonial[];
  autoPlay?: boolean;
  interval?: number;
}

export default function TestimonialSlider({
  testimonials,
  autoPlay = true,
  interval = 5000,
}: TestimonialSliderProps) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, [testimonials.length]);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, [testimonials.length]);

  useEffect(() => {
    if (!autoPlay || paused) return;
    const timer = setInterval(next, interval);
    return () => clearInterval(timer);
  }, [autoPlay, paused, interval, next]);

  const t = testimonials[current];
  const accentColor = t.division === "landworks" ? "#4A7C59" : "#C8A96E";

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 60 : -60 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -60 : 60 }),
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="max-w-3xl mx-auto text-center px-4">
              {/* Quote icon */}
              <div className="flex justify-center mb-6">
                <div
                  className="w-12 h-12 border flex items-center justify-center"
                  style={{ borderColor: `${accentColor}40`, backgroundColor: `${accentColor}10` }}
                >
                  <Quote className="w-5 h-5" style={{ color: accentColor }} />
                </div>
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" style={{ color: accentColor }} />
                ))}
              </div>

              {/* Quote */}
              <blockquote
                className="text-xl md:text-2xl font-display font-light text-koen-white leading-relaxed mb-8 italic"
                style={{ fontFamily: "var(--font-display)" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-px mb-3"
                  style={{ backgroundColor: accentColor }}
                />
                <p
                  className="text-sm font-semibold text-koen-white"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {t.author}
                </p>
                <p
                  className="text-xs text-koen-ash"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {t.location}
                </p>
                <span
                  className="text-[10px] tracking-widest uppercase mt-1 font-semibold"
                  style={{ color: `${accentColor}80`, fontFamily: "var(--font-body)" }}
                >
                  {t.division === "landworks" ? "Landworks Client" : "Outdoor Living Client"}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6 mt-10">
        <button
          onClick={prev}
          className="w-10 h-10 border border-white/10 flex items-center justify-center text-koen-ash hover:border-koen-gold hover:text-koen-gold transition-all duration-300"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > current ? 1 : -1);
                setCurrent(i);
              }}
              className="transition-all duration-300"
              style={{
                width: i === current ? "24px" : "8px",
                height: "2px",
                backgroundColor: i === current ? "#C8A96E" : "rgba(255,255,255,0.2)",
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-10 h-10 border border-white/10 flex items-center justify-center text-koen-ash hover:border-koen-gold hover:text-koen-gold transition-all duration-300"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
