import type { Metadata } from "next";
import Link from "next/link";
import Hero from "@/components/sections/Hero";
import CTASection from "@/components/sections/CTASection";
import { blogPosts } from "@/lib/data/blog";
import { formatDate } from "@/lib/utils";
import { ArrowRight, Calendar, Tag } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog & Insights | KOEN",
  description:
    "Expert insights on land clearing, site work, outdoor living, and property development from the KOEN team.",
};

export default function BlogPage() {
  return (
    <>
      <Hero
        overline="Knowledge & Insights"
        headline={`The KOEN<br /><span style="color:#C8A96E">Blog.</span>`}
        subheadline="Expert insights on land clearing, site development, and luxury outdoor living from the KOEN team."
        variant="home"
        minHeight="60vh"
        scrollIndicator={false}
      />

      <section className="section-padding bg-koen-black">
        <div className="container-default">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => {
              const divisionColor = post.division === "landworks" ? "#4A7C59" : "#C8A96E";
              return (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group block bg-koen-charcoal border border-white/5 hover:border-koen-gold/25 transition-all duration-500 overflow-hidden"
                >
                  {/* Top accent */}
                  <div
                    className="w-0 h-0.5 group-hover:w-full transition-all duration-500"
                    style={{ backgroundColor: divisionColor }}
                  />

                  {/* Image placeholder */}
                  <div
                    className="h-48 relative overflow-hidden"
                    style={{
                      background:
                        post.division === "landworks"
                          ? "linear-gradient(135deg, #1C2B1F, #0F1A12)"
                          : "linear-gradient(135deg, #2E2318, #0A0805)",
                    }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span
                        className="text-5xl font-display font-bold opacity-8"
                        style={{ color: divisionColor, fontFamily: "var(--font-display)" }}
                      >
                        KOEN
                      </span>
                    </div>
                    {post.division && (
                      <div className="absolute top-4 left-4">
                        <span
                          className="text-[10px] tracking-widest uppercase font-semibold px-2.5 py-1 border"
                          style={{
                            color: divisionColor,
                            borderColor: `${divisionColor}50`,
                            backgroundColor: "rgba(10,10,10,0.7)",
                            fontFamily: "var(--font-body)",
                          }}
                        >
                          {post.division === "landworks" ? "Landworks" : "Outdoor Living"}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-7">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1.5 text-xs text-koen-ash" style={{ fontFamily: "var(--font-body)" }}>
                        <Calendar className="w-3 h-3" />
                        {formatDate(post.publishedAt)}
                      </div>
                    </div>

                    <h2
                      className="text-xl font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300 leading-snug mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {post.title}
                    </h2>

                    <p
                      className="text-sm text-koen-ash leading-relaxed mb-6 line-clamp-3"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {post.excerpt}
                    </p>

                    <div
                      className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase border-t border-white/5 pt-5"
                      style={{ color: divisionColor, fontFamily: "var(--font-body)" }}
                    >
                      Read Article
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CTASection
        headline="Ready to Start Your Project?"
        subtext="Put our expertise to work for your property. Request a free estimate today."
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
