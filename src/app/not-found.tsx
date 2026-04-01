import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0A0A0A" }}
    >
      <div className="text-center px-6">
        <div
          className="text-[12rem] font-display font-bold leading-none opacity-5 select-none"
          style={{ color: "#C8A96E", fontFamily: "var(--font-display)" }}
        >
          404
        </div>
        <div className="-mt-16 relative z-10">
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="divider-gold" />
            <span
              className="text-xs tracking-widest uppercase font-semibold text-koen-gold"
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.3em" }}
            >
              Page Not Found
            </span>
            <div className="divider-gold" />
          </div>
          <h1
            className="text-4xl md:text-5xl font-display font-bold text-koen-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            This Page Doesn&rsquo;t Exist.
          </h1>
          <p
            className="text-base text-koen-ash mb-10 max-w-md mx-auto"
            style={{ fontFamily: "var(--font-body)" }}
          >
            The page you&rsquo;re looking for has moved or doesn&rsquo;t exist. Let us help you find what you need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-koen-gold-light transition-all duration-300 hover:scale-105"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Go Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-koen-gold/40 text-koen-gold text-sm font-semibold tracking-widest uppercase px-8 py-4 hover:bg-koen-gold hover:text-koen-black transition-all duration-300"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
