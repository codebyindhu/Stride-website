"use client";

import { Button } from "@/components/ui/button";
import { MessageCircle, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/services-data";
import Link from "next/link";

export function CTABanner() {
  return (
    <section className="bg-[#F2F2F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative mx-auto max-w-3xl text-center">
          {/* Gold Divider Top */}
          <div className="absolute -top-6 left-1/2 h-px w-20 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
          
          {/* Label */}
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#C9A96E]">
            Get Started Today
          </span>

          {/* Heading */}
          <h2 className="font-serif text-3xl font-medium text-[#0A1F2F] sm:text-4xl lg:text-5xl">
            Ready to Launch
            <br />
            Your Website?
          </h2>

          {/* Gold Divider */}
          <div className="mx-auto my-8 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />

          {/* Description */}
          <p className="mx-auto max-w-lg text-base text-[#64748B]">
            Join hundreds of satisfied clients who have transformed their digital presence with our premium services.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="gap-2 rounded-full bg-[#C9A96E] px-8 py-6 text-base font-medium text-[#0A1F2F] shadow-lg shadow-[#C9A96E]/20 transition-all duration-300 hover:bg-[#D4B98A]"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I am interested in your services")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Contact Us
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group gap-2 rounded-full border-2 border-[#0A1F2F] bg-transparent px-8 py-6 text-base font-medium text-[#0A1F2F] transition-all duration-300 hover:bg-[#0A1F2F] hover:text-[#F2F2F2]"
            >
              <Link href="/categories">
                View Services
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-[#64748B]">
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
              <span>Trusted Globally</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
              <span>Premium Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
