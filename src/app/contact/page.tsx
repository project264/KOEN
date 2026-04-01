import type { Metadata } from "next";
import ContactForm from "@/components/forms/ContactForm";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Request Estimate | KOEN",
  description:
    "Request a free estimate or contact KOEN Landworks and Outdoor Living. Serving Charlotte, NC and surrounding areas. Call (704) 555-1234.",
};

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "(704) 555-1234",
    href: "tel:+17045551234",
    desc: "Call us directly",
  },
  {
    icon: Mail,
    label: "Email",
    value: "info@koenpro.com",
    href: "mailto:info@koenpro.com",
    desc: "We respond within 24 hours",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "Charlotte Metro, NC",
    href: "/service-areas",
    desc: "8+ counties served",
  },
  {
    icon: Clock,
    label: "Office Hours",
    value: "Mon–Fri: 7AM–6PM",
    href: null,
    desc: "Estimates available anytime",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-16 min-h-[50vh] flex items-end"
        style={{ background: "linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #0A0A0A 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #C8A96E88 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-koen-black to-transparent" />
        <div className="container-default relative z-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="divider-gold-left" />
            <span
              className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
            >
              Get Started
            </span>
          </div>
          <h1
            className="text-5xl md:text-6xl font-display font-bold text-koen-white leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Request a Free<br />
            <span className="text-gradient-gold">Estimate.</span>
          </h1>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <h2
                  className="text-2xl font-display font-semibold text-koen-white mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Tell Us About Your Project
                </h2>
                <p
                  className="text-sm text-koen-ash leading-relaxed"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Fill out the form below and a member of our team will respond within one business day. We visit every site in person before providing a detailed estimate.
                </p>
              </div>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Cards */}
              {contactDetails.map((item) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-koen-gold/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-koen-gold" />
                    </div>
                    <div>
                      <p
                        className="text-xs tracking-widest uppercase font-semibold text-koen-ash/60 mb-0.5"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {item.label}
                      </p>
                      <p
                        className="text-base font-semibold text-koen-white"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {item.value}
                      </p>
                      <p
                        className="text-xs text-koen-ash mt-0.5"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
                return (
                  <div
                    key={item.label}
                    className="bg-koen-charcoal border border-white/5 p-6"
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        className="block hover:opacity-80 transition-opacity duration-300"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </div>
                );
              })}

              {/* Division Quick Links */}
              <div className="bg-koen-charcoal border border-white/5 p-6">
                <h3
                  className="text-xs tracking-widest uppercase font-semibold text-koen-gold mb-4"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
                >
                  Our Services
                </h3>
                <div className="space-y-2">
                  {[
                    { label: "KOEN Landworks", href: "/landworks", color: "#4A7C59" },
                    { label: "KOEN Outdoor Living", href: "/outdoor-living", color: "#C8A96E" },
                    { label: "Project Portfolio", href: "/projects", color: "#A8A8A8" },
                    { label: "Service Areas", href: "/service-areas", color: "#A8A8A8" },
                  ].map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="flex items-center justify-between text-sm text-koen-silver/70 hover:text-koen-gold transition-colors duration-300 py-1.5"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
