"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  division: z.enum(["landworks", "outdoor-living", "both", ""]).optional(),
  service: z.string().optional(),
  message: z.string().min(10, "Please describe your project (at least 10 characters)"),
  location: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

interface ContactFormProps {
  division?: "landworks" | "outdoor-living";
  service?: string;
}

export default function ContactForm({ division, service }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      division: division || "",
      service: service || "",
    },
  });

  const onSubmit = async (data: FormData) => {
    setStatus("loading");
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setStatus("success");
    reset();
  };

  const inputClass =
    "w-full bg-koen-graphite border border-white/10 text-koen-white text-sm px-4 py-3.5 focus:outline-none focus:border-koen-gold/50 transition-colors duration-300 placeholder-koen-ash/50";
  const labelClass = "block text-xs tracking-widest uppercase font-semibold text-koen-silver/70 mb-2";

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-8">
        <div className="w-16 h-16 border border-koen-gold/40 flex items-center justify-center mb-6">
          <CheckCircle className="w-8 h-8 text-koen-gold" />
        </div>
        <h3
          className="text-2xl font-display font-semibold text-koen-white mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Request Received
        </h3>
        <p
          className="text-sm text-koen-ash max-w-md leading-relaxed"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Thank you for reaching out. Our team will review your project details and contact you within one business day.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-8 text-xs tracking-widest uppercase font-semibold text-koen-gold/70 hover:text-koen-gold transition-colors duration-300"
          style={{ fontFamily: "var(--font-body)" }}
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            className={labelClass}
            style={{ fontFamily: "var(--font-body)" }}
          >
            Full Name *
          </label>
          <input
            {...register("name")}
            className={inputClass}
            placeholder="Your full name"
            style={{ fontFamily: "var(--font-body)" }}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1" style={{ fontFamily: "var(--font-body)" }}>
              <AlertCircle className="w-3 h-3" /> {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label className={labelClass} style={{ fontFamily: "var(--font-body)" }}>
            Email Address *
          </label>
          <input
            {...register("email")}
            type="email"
            className={inputClass}
            placeholder="your@email.com"
            style={{ fontFamily: "var(--font-body)" }}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1" style={{ fontFamily: "var(--font-body)" }}>
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className={labelClass} style={{ fontFamily: "var(--font-body)" }}>
            Phone Number
          </label>
          <input
            {...register("phone")}
            type="tel"
            className={inputClass}
            placeholder="(704) 000-0000"
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>
        <div>
          <label className={labelClass} style={{ fontFamily: "var(--font-body)" }}>
            Property Location
          </label>
          <input
            {...register("location")}
            className={inputClass}
            placeholder="City, County, or Address"
            style={{ fontFamily: "var(--font-body)" }}
          />
        </div>
      </div>

      <div>
        <label className={labelClass} style={{ fontFamily: "var(--font-body)" }}>
          Division
        </label>
        <select
          {...register("division")}
          className={`${inputClass} cursor-pointer`}
          style={{ fontFamily: "var(--font-body)" }}
        >
          <option value="">Select a division...</option>
          <option value="landworks">KOEN Landworks</option>
          <option value="outdoor-living">KOEN Outdoor Living</option>
          <option value="both">Both</option>
        </select>
      </div>

      <div>
        <label className={labelClass} style={{ fontFamily: "var(--font-body)" }}>
          Project Description *
        </label>
        <textarea
          {...register("message")}
          rows={5}
          className={`${inputClass} resize-none`}
          placeholder="Tell us about your project — scope, timeline, and any specific details..."
          style={{ fontFamily: "var(--font-body)" }}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1.5 flex items-center gap-1" style={{ fontFamily: "var(--font-body)" }}>
            <AlertCircle className="w-3 h-3" /> {errors.message.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-koen-gold text-koen-black text-sm font-semibold tracking-widest uppercase px-10 py-4 hover:bg-koen-gold-light disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 active:scale-100 disabled:hover:scale-100"
        style={{ fontFamily: "var(--font-body)" }}
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            Request Estimate
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {status === "error" && (
        <p className="text-red-400 text-sm flex items-center gap-2" style={{ fontFamily: "var(--font-body)" }}>
          <AlertCircle className="w-4 h-4" />
          Something went wrong. Please try again or call us directly.
        </p>
      )}
    </form>
  );
}
