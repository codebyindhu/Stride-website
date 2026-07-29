"use client";

import Link from "next/link";
import { categories } from "@/lib/services-data";
import { Video, Code, Heart, Plane, GraduationCap, Gift, Laptop, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  video: Video,
  code: Code,
  heart: Heart,
  plane: Plane,
  graduation: GraduationCap,
  gift: Gift,
  laptop: Laptop,
};

export function CategoriesSection() {
  return (
    <section id="services" className="bg-[#F2F2F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#C9A96E]">
            Our Services
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#0A1F2F] sm:text-4xl lg:text-5xl">
            Premium Digital Solutions
          </h2>
          {/* Gold Divider */}
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
          <p className="mx-auto mt-6 max-w-xl text-base text-[#64748B]">
            Expertly crafted services designed to elevate your digital presence
          </p>
        </div>

        {/* Services Grid - 3 Columns */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.slice(0, 6).map((category) => {
            const Icon = iconMap[category.icon] || Laptop;
            return (
              <Link
                key={category.id}
                href={`/categories/${category.id}`}
                className="premium-card group relative flex flex-col overflow-hidden rounded-xl bg-white p-8 shadow-sm"
              >
                {/* Minimal Icon */}
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg bg-[#0A1F2F]">
                  <Icon className="h-5 w-5 text-[#C9A96E]" />
                </div>

                {/* Content */}
                <h3 className="mb-2 text-lg font-semibold text-[#0A1F2F] transition-colors group-hover:text-[#C9A96E]">
                  {category.name}
                </h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-[#64748B]">
                  {category.description}
                </p>

                {/* Link */}
                <div className="flex items-center gap-2 text-sm font-medium text-[#C9A96E]">
                  <span>Explore</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>

                {/* Subtle border on hover */}
                <div className="pointer-events-none absolute inset-0 rounded-xl border-2 border-transparent transition-colors group-hover:border-[#C9A96E]/20" />
              </Link>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-14 text-center">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0A1F2F] bg-transparent px-8 py-3 text-sm font-medium text-[#0A1F2F] transition-all duration-300 hover:bg-[#0A1F2F] hover:text-[#F2F2F2]"
          >
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
