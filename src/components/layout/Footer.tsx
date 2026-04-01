import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight, Globe, Share2 } from "lucide-react";

const landworksLinks = [
  { name: "Land Clearing", href: "/landworks/land-clearing" },
  { name: "Site Work & Excavation", href: "/landworks/site-work-excavation" },
  { name: "Forestry Mulching", href: "/landworks/forestry-mulching" },
  { name: "Grading", href: "/landworks/grading" },
  { name: "Drainage Solutions", href: "/landworks/drainage-solutions" },
  { name: "Pond Installations", href: "/landworks/pond-installations" },
  { name: "Concrete", href: "/landworks/concrete" },
  { name: "All Landworks Services →", href: "/landworks" },
];

const outdoorLinks = [
  { name: "Paver Patios", href: "/outdoor-living/paver-patios" },
  { name: "Fiberglass Pools", href: "/outdoor-living/fiberglass-pools" },
  { name: "Decks", href: "/outdoor-living/decks" },
  { name: "Fireplaces & Fire Pits", href: "/outdoor-living/fireplaces-fire-pits" },
  { name: "Custom Concrete", href: "/outdoor-living/custom-concrete" },
  { name: "Lighting Integrations", href: "/outdoor-living/lighting-integrations" },
  { name: "Full Outdoor Design", href: "/outdoor-living/full-outdoor-design" },
  { name: "All Outdoor Living Services →", href: "/outdoor-living" },
];

const companyLinks = [
  { name: "About KOEN", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Service Areas", href: "/service-areas" },
  { name: "Blog / Insights", href: "/blog" },
  { name: "Contact", href: "/contact" },
  { name: "Request Estimate", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-koen-charcoal border-t border-white/5">
      {/* CTA Band */}
      <div className="bg-koen-gold">
        <div className="container-wide py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-koen-black text-xs tracking-widest uppercase font-semibold mb-1" style={{ fontFamily: "var(--font-body)" }}>
              Ready to start your project?
            </p>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-koen-black" style={{ fontFamily: "var(--font-display)" }}>
              Request a Free Estimate Today
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="tel:+17045551234"
              className="inline-flex items-center gap-2 bg-koen-black text-koen-gold text-sm font-semibold tracking-widest uppercase px-6 py-3.5 hover:bg-koen-bark transition-all duration-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border-2 border-koen-black text-koen-black text-sm font-semibold tracking-widest uppercase px-6 py-3.5 hover:bg-koen-black hover:text-koen-gold transition-all duration-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Get Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col leading-none mb-6">
              <span className="text-3xl font-display font-bold tracking-[0.25em] text-koen-white" style={{ fontFamily: "var(--font-display)" }}>
                KOEN
              </span>
              <span className="text-[9px] tracking-[0.3em] text-koen-gold/70 uppercase font-body mt-1">
                Landworks · Outdoor Living
              </span>
            </Link>
            <p className="text-koen-ash text-sm leading-relaxed mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Premium earthwork, site development, and outdoor living construction serving the greater Charlotte, NC region.
            </p>
            <div className="space-y-3">
              <a
                href="tel:+17045551234"
                className="flex items-center gap-3 text-sm text-koen-silver hover:text-koen-gold transition-colors duration-300"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Phone className="w-4 h-4 text-koen-gold flex-shrink-0" />
                (704) 555-1234
              </a>
              <a
                href="mailto:info@koenpro.com"
                className="flex items-center gap-3 text-sm text-koen-silver hover:text-koen-gold transition-colors duration-300"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Mail className="w-4 h-4 text-koen-gold flex-shrink-0" />
                info@koenpro.com
              </a>
              <div className="flex items-start gap-3 text-sm text-koen-silver">
                <MapPin className="w-4 h-4 text-koen-gold flex-shrink-0 mt-0.5" />
                <span style={{ fontFamily: "var(--font-body)" }}>Charlotte Metro, NC<br />& Surrounding Counties</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="#"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-koen-ash hover:border-koen-gold hover:text-koen-gold transition-all duration-300"
                aria-label="Facebook"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-koen-ash hover:border-koen-gold hover:text-koen-gold transition-all duration-300"
                aria-label="Instagram"
              >
                <Share2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Landworks Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Koen Landworks
            </h4>
            <ul className="space-y-2.5">
              {landworksLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-koen-ash hover:text-koen-gold transition-colors duration-300 animated-underline"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Outdoor Living Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Koen Outdoor Living
            </h4>
            <ul className="space-y-2.5">
              {outdoorLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-koen-ash hover:text-koen-gold transition-colors duration-300 animated-underline"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-6" style={{ fontFamily: "var(--font-body)" }}>
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-koen-ash hover:text-koen-gold transition-colors duration-300 animated-underline"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 border border-white/8 bg-koen-graphite/30">
              <p className="text-xs text-koen-ash mb-1" style={{ fontFamily: "var(--font-body)" }}>Serving</p>
              <p className="text-sm font-semibold text-koen-silver" style={{ fontFamily: "var(--font-body)" }}>
                Charlotte · Mooresville · Lake Norman · Huntersville · Davidson & More
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="container-wide py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-koen-ash/60" style={{ fontFamily: "var(--font-body)" }}>
            © {new Date().getFullYear()} KOEN. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="text-xs text-koen-ash/60 hover:text-koen-gold transition-colors duration-300" style={{ fontFamily: "var(--font-body)" }}>
              Privacy Policy
            </Link>
            <Link href="/contact" className="text-xs text-koen-ash/60 hover:text-koen-gold transition-colors duration-300" style={{ fontFamily: "var(--font-body)" }}>
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
