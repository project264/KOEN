import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { blogPosts, getPostBySlug } from "@/lib/data/blog";
import CTASection from "@/components/sections/CTASection";
import { formatDate } from "@/lib/utils";
import { ArrowLeft, Calendar, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.title} | KOEN Blog`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const accentColor = post.division === "landworks" ? "#4A7C59" : "#C8A96E";
  const related = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      {/* Header */}
      <section
        className="relative pt-40 pb-16 min-h-[55vh] flex items-end"
        style={{
          background:
            post.division === "landworks"
              ? "linear-gradient(135deg, #0F1A12 0%, #1C2B1F 50%, #0A0A0A 100%)"
              : "linear-gradient(135deg, #0A0805 0%, #2E2318 50%, #0A0A0A 100%)",
        }}
      >
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-koen-black to-transparent" />

        <div className="container-narrow relative z-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs tracking-widest uppercase font-semibold text-koen-ash hover:text-koen-gold transition-colors duration-300 mb-8"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Articles
          </Link>

          {post.division && (
            <span
              className="inline-block text-xs tracking-widest uppercase font-semibold px-3 py-1.5 mb-4 border"
              style={{
                color: accentColor,
                borderColor: `${accentColor}50`,
                backgroundColor: `${accentColor}12`,
                fontFamily: "var(--font-body)",
              }}
            >
              {post.division === "landworks" ? "Landworks" : "Outdoor Living"}
            </span>
          )}

          <h1
            className="text-4xl md:text-5xl font-display font-bold text-koen-white leading-tight mb-5"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-koen-ash">
            <div className="flex items-center gap-2" style={{ fontFamily: "var(--font-body)" }}>
              <Calendar className="w-4 h-4" style={{ color: accentColor }} />
              {formatDate(post.publishedAt)}
            </div>
            <span style={{ fontFamily: "var(--font-body)" }}>By {post.author}</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="section-padding bg-koen-black">
        <div className="container-narrow">
          <div
            className="prose prose-invert prose-lg max-w-none"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {post.content.split("\n").map((paragraph, i) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
                return (
                  <h3
                    key={i}
                    className="text-2xl font-display font-semibold text-koen-white mt-10 mb-4"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {trimmed.replace(/\*\*/g, "")}
                  </h3>
                );
              }

              if (trimmed.startsWith("- ")) {
                return (
                  <div key={i} className="flex items-start gap-3 mb-2 ml-4">
                    <div className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0" style={{ backgroundColor: accentColor }} />
                    <span className="text-base text-koen-ash leading-relaxed">{trimmed.slice(2)}</span>
                  </div>
                );
              }

              if (trimmed.match(/^\d+\.\s/)) {
                const [, text] = trimmed.match(/^\d+\.\s(.+)$/) || [];
                if (text) {
                  const boldMatch = text.match(/^\*\*(.+?)\*\*\s*—\s*(.+)/);
                  if (boldMatch) {
                    return (
                      <div key={i} className="flex gap-3 mb-3 ml-4">
                        <div className="w-1.5 h-1.5 rounded-full mt-2.5 flex-shrink-0" style={{ backgroundColor: accentColor }} />
                        <span className="text-base text-koen-ash leading-relaxed">
                          <strong className="text-koen-white">{boldMatch[1]}</strong> — {boldMatch[2]}
                        </span>
                      </div>
                    );
                  }
                }
              }

              return (
                <p key={i} className="text-base text-koen-ash leading-relaxed mb-5">
                  {trimmed}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          {post.tags.length > 0 && (
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs tracking-widest uppercase font-medium px-3 py-1.5 border border-white/10 text-koen-ash"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related Articles */}
      {related.length > 0 && (
        <section className="section-padding bg-koen-charcoal border-t border-white/5">
          <div className="container-default">
            <h2
              className="text-3xl font-display font-bold text-koen-white mb-10"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Related Articles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group flex gap-5 bg-koen-graphite border border-white/5 hover:border-koen-gold/25 transition-all duration-400 p-6"
                >
                  <div className="flex-1">
                    <h3
                      className="text-lg font-display font-semibold text-koen-white group-hover:text-koen-gold transition-colors duration-300 mb-2 leading-snug"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-sm text-koen-ash line-clamp-2 leading-relaxed" style={{ fontFamily: "var(--font-body)" }}>{p.excerpt}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 flex-shrink-0 text-koen-ash group-hover:text-koen-gold group-hover:translate-x-1 transition-all duration-300 mt-1" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        headline="Put Our Expertise to Work."
        division={post.division}
        primaryCTA={{ label: "Request Estimate", href: "/contact" }}
        secondaryCTA={{ label: "(704) 555-1234", href: "tel:+17045551234", isPhone: true }}
      />
    </>
  );
}
