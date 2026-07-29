"use client";

import { Button } from "@/components/ui/button";
import { X, Check, MessageCircle, ArrowRight } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export function ProblemSolutionSection() {
  return (
    <section className="bg-secondary py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Problem Side */}
          <div className="relative rounded-2xl border border-red-500/20 bg-red-500/5 p-8 lg:p-10">
            <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-red-500">
              <X className="h-5 w-5 text-white" />
            </div>
            <h3 className="mb-6 text-2xl font-bold text-foreground">
              Without a Website
            </h3>
            <ul className="space-y-4">
              {[
                "No online presence = Missing customers",
                "Competitors taking your business",
                "Difficult to build trust",
                "Limited reach to local area only",
                "No 24/7 availability for inquiries",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <X className="mt-0.5 h-5 w-5 flex-shrink-0 text-red-500" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Solution Side */}
          <div className="relative rounded-2xl border border-primary/30 bg-primary/5 p-8 lg:p-10 gold-glow">
            <div className="absolute -top-4 left-6 flex h-8 w-8 items-center justify-center rounded-full bg-primary">
              <Check className="h-5 w-5 text-primary-foreground" />
            </div>
            <h3 className="mb-6 text-2xl font-bold text-foreground">
              With Stride Website
            </h3>
            <ul className="space-y-4">
              {[
                "Professional online presence",
                "Reach customers worldwide 24/7",
                "Build instant trust & credibility",
                "Grow your business exponentially",
                "Get more leads and conversions",
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="mb-6 text-xl font-semibold text-foreground">
            Don&apos;t let your competitors win. Get your website today!
          </p>
          <Button asChild size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 gold-glow-hover px-8 py-6 text-lg font-semibold">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to grow my business with a professional website")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Start Your Website Today
              <ArrowRight className="h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
