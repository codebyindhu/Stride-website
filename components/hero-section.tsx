"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#0A1F2F]">
      {/* Soft Glow Accent */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#C9A96E]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#C9A96E]/5 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 pb-20 pt-32 text-center lg:px-8 lg:pb-28 lg:pt-40">
        {/* Small Label */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10 px-4 py-2">
          <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
          <span className="text-sm font-medium tracking-wider text-[#C9A96E]">
            Owned by Indhu Manyam
          </span>
        </div>

        {/* Main Heading */}
        <h1 className="font-serif text-4xl font-medium leading-tight text-[#F2F2F2] sm:text-5xl lg:text-6xl">
          Launch Your Website Today
        </h1>

        {/* Pricing Line */}
        <div className="mt-6 text-xl text-[#F2F2F2]/80 sm:text-2xl">
          Starting at{" "}
          <span className="font-semibold text-[#C9A96E]">₹999</span>
          {" "}only
        </div>

        {/* Thin Gold Divider */}
        <div className="mx-auto my-8 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />

        {/* Subtext */}
        <p className="mx-auto max-w-md text-lg text-[#94A3B8]">
          Modern, fast and high-converting websites
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          {/* Primary: Get Started - Gold Fill */}
          <Button
            asChild
            size="lg"
            className="gap-2 rounded-full bg-[#C9A96E] px-8 py-6 text-base font-medium text-[#0A1F2F] shadow-lg shadow-[#C9A96E]/20 transition-all duration-300 hover:bg-[#D4B98A] hover:shadow-xl hover:shadow-[#C9A96E]/30"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to get started with a website")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Get Started
            </a>
          </Button>

          {/* Secondary: View Sample - Gold Outline */}
          <Button
            asChild
            size="lg"
            variant="outline"
            className="group gap-2 rounded-full border-2 border-[#C9A96E]/50 bg-transparent px-8 py-6 text-base font-medium text-[#F2F2F2] transition-all duration-300 hover:border-[#C9A96E] hover:text-[#C9A96E]"
          >
            <Link href="/categories">
              View Sample
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Trust Indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[#94A3B8]">
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
            <span>Trusted Globally</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
            <span>Fast Delivery</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}
