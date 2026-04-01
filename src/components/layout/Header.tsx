"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const landworksServices = [
  { name: "Land Clearing", href: "/landworks/land-clearing" },
  { name: "Site Work & Excavation", href: "/landworks/site-work-excavation" },
  { name: "Forestry Mulching", href: "/landworks/forestry-mulching" },
  { name: "Grading", href: "/landworks/grading" },
  { name: "Pond Installations", href: "/landworks/pond-installations" },
  { name: "Drainage Solutions", href: "/landworks/drainage-solutions" },
  { name: "Concrete", href: "/landworks/concrete" },
  { name: "Driveway & Road Cut-Ins", href: "/landworks/driveway-road-cut-ins" },
];

const outdoorServices = [
  { name: "Paver Patios", href: "/outdoor-living/paver-patios" },
  { name: "Decks", href: "/outdoor-living/decks" },
  { name: "Fiberglass Pools", href: "/outdoor-living/fiberglass-pools" },
  { name: "Fireplaces & Fire Pits", href: "/outdoor-living/fireplaces-fire-pits" },
  { name: "Custom Concrete", href: "/outdoor-living/custom-concrete" },
  { name: "Lighting Integrations", href: "/outdoor-living/lighting-integrations" },
  { name: "Driveways & Walkways", href: "/outdoor-living/driveways-walkways" },
  { name: "Full Outdoor Design", href: "/outdoor-living/full-outdoor-design" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 40);
  });

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  const isLandworks = pathname?.startsWith("/landworks");
  const isOutdoor = pathname?.startsWith("/outdoor-living");

  return (
    <>
      <motion.header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-koen-black/95 backdrop-blur-md border-b border-white/5 py-3"
            : "bg-transparent py-5"
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container-wide flex items-center justify-between gap-8">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="text-2xl font-display font-bold tracking-[0.2em] text-koen-white group-hover:text-koen-gold transition-colors duration-300"
              style={{ fontFamily: "var(--font-display)" }}
            >
              KOEN
            </span>
            <span className="text-[9px] tracking-[0.35em] text-koen-gold/80 uppercase font-body mt-0.5">
              Landworks · Outdoor Living
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              href="/"
              className={cn(
                "nav-link text-xs tracking-widest uppercase font-semibold",
                pathname === "/" ? "text-koen-gold" : ""
              )}
              style={{ fontFamily: "var(--font-body)" }}
            >
              Home
            </Link>

            {/* Landworks Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("landworks")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/landworks"
                className={cn(
                  "nav-link text-xs tracking-widest uppercase font-semibold flex items-center gap-1",
                  isLandworks ? "text-koen-gold" : ""
                )}
                style={{ fontFamily: "var(--font-body)" }}
              >
                Landworks
                <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", openDropdown === "landworks" ? "rotate-180" : "")} />
              </Link>
              <AnimatePresence>
                {openDropdown === "landworks" && (
                  <motion.div
                    className="absolute top-full left-0 pt-3 w-64"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-koen-charcoal border border-white/10 p-2">
                      {landworksServices.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="flex items-center gap-2 px-4 py-2.5 text-xs text-koen-silver hover:text-koen-gold hover:bg-white/5 transition-all duration-200 group"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                          {service.name}
                        </Link>
                      ))}
                      <div className="border-t border-white/10 mt-2 pt-2">
                        <Link
                          href="/landworks"
                          className="flex items-center gap-2 px-4 py-2.5 text-xs text-koen-gold font-semibold hover:bg-koen-gold/10 transition-all duration-200"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          View All Services →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Outdoor Living Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("outdoor")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                href="/outdoor-living"
                className={cn(
                  "nav-link text-xs tracking-widest uppercase font-semibold flex items-center gap-1",
                  isOutdoor ? "text-koen-gold" : ""
                )}
                style={{ fontFamily: "var(--font-body)" }}
              >
                Outdoor Living
                <ChevronDown className={cn("w-3 h-3 transition-transform duration-300", openDropdown === "outdoor" ? "rotate-180" : "")} />
              </Link>
              <AnimatePresence>
                {openDropdown === "outdoor" && (
                  <motion.div
                    className="absolute top-full left-0 pt-3 w-64"
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-koen-charcoal border border-white/10 p-2">
                      {outdoorServices.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          className="flex items-center gap-2 px-4 py-2.5 text-xs text-koen-silver hover:text-koen-gold hover:bg-white/5 transition-all duration-200 group"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                          {service.name}
                        </Link>
                      ))}
                      <div className="border-t border-white/10 mt-2 pt-2">
                        <Link
                          href="/outdoor-living"
                          className="flex items-center gap-2 px-4 py-2.5 text-xs text-koen-gold font-semibold hover:bg-koen-gold/10 transition-all duration-200"
                          style={{ fontFamily: "var(--font-body)" }}
                        >
                          View All Services →
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {[
              { label: "Projects", href: "/projects" },
              { label: "Service Areas", href: "/service-areas" },
              { label: "About", href: "/about" },
              { label: "Blog", href: "/blog" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "nav-link text-xs tracking-widest uppercase font-semibold",
                  pathname?.startsWith(item.href) ? "text-koen-gold" : ""
                )}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+17045551234"
              className="hidden md:flex items-center gap-2 text-xs text-koen-gold/80 hover:text-koen-gold transition-colors duration-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone className="w-3 h-3" />
              (704) 555-1234
            </a>
            <Link
              href="/contact"
              className="hidden lg:inline-flex items-center gap-2 bg-koen-gold text-koen-black text-xs font-semibold tracking-widest uppercase px-6 py-3 hover:bg-koen-gold-light transition-all duration-300 hover:scale-105 active:scale-100"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Request Estimate
            </Link>
            <button
              className="lg:hidden text-koen-white/80 hover:text-koen-gold transition-colors duration-300 p-1"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/70 z-50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-80 bg-koen-charcoal z-50 flex flex-col overflow-y-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <Link href="/" className="flex flex-col leading-none" onClick={() => setMobileOpen(false)}>
                  <span className="text-xl font-display font-bold tracking-[0.2em] text-koen-white" style={{ fontFamily: "var(--font-display)" }}>
                    KOEN
                  </span>
                  <span className="text-[8px] tracking-[0.3em] text-koen-gold/80 uppercase font-body mt-0.5">
                    Landworks · Outdoor Living
                  </span>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="text-koen-white/60 hover:text-koen-gold transition-colors p-1"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 p-6 space-y-1">
                {[
                  { label: "Home", href: "/" },
                  { label: "Landworks", href: "/landworks" },
                  { label: "Outdoor Living", href: "/outdoor-living" },
                  { label: "Projects", href: "/projects" },
                  { label: "Service Areas", href: "/service-areas" },
                  { label: "About", href: "/about" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "block px-4 py-3 text-sm tracking-widest uppercase font-semibold transition-all duration-200 border-l-2",
                      pathname === item.href || pathname?.startsWith(item.href + "/")
                        ? "text-koen-gold border-koen-gold bg-koen-gold/5"
                        : "text-koen-silver border-transparent hover:text-koen-gold hover:border-koen-gold/50 hover:bg-white/3"
                    )}
                    style={{ fontFamily: "var(--font-body)" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="p-6 border-t border-white/10 space-y-3">
                <a
                  href="tel:+17045551234"
                  className="flex items-center justify-center gap-2 w-full border border-koen-gold/40 text-koen-gold text-sm font-semibold tracking-wider py-3 hover:bg-koen-gold/10 transition-all duration-300"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <Phone className="w-4 h-4" />
                  (704) 555-1234
                </a>
                <Link
                  href="/contact"
                  className="flex items-center justify-center bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase py-3 hover:bg-koen-gold-light transition-all duration-300"
                  style={{ fontFamily: "var(--font-body)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  Request Estimate
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
