"use client";

import Link from "next/link";
import Image from "next/image";
import { getFeaturedServices, getWhatsAppLink } from "@/lib/services-data";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, MessageCircle, BadgeCheck } from "lucide-react";

export function FeaturedServices() {
  const featured = getFeaturedServices();

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Services
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Our most popular services with the best value
            </p>
          </div>
          <Link
            href="/categories"
            className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary/80"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Sales Message Banner */}
        <div className="mb-8 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-4 text-center">
          <p className="text-lg font-semibold text-foreground">
            Get the lowest price compared to any other website — <span className="text-primary">Guaranteed</span>
          </p>
        </div>

        {/* Featured Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map(({ category, service }) => (
            <div
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={service.image}
                  alt={service.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Category Badge */}
                <div className="absolute left-3 top-3 rounded-full bg-background/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                  {category.name}
                </div>
                {/* Lowest Price Badge */}
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  <BadgeCheck className="h-3 w-3" />
                  Lowest Price
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                  {service.name}
                </h3>

                {/* Delivery Time */}
                <div className="mb-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {service.deliveryTime}
                </div>

                {/* Pricing */}
                <div className="mb-4 flex flex-col gap-1">
                  {service.marketPrice && (
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">Present Market Price -</span>
                      <span className="text-lg font-semibold text-muted-foreground line-through">
                        ₹{service.marketPrice}
                      </span>
                    </div>
                  )}
                  <span className="text-sm font-medium text-primary">
                    Want our price? Click Order to get lowest price
                  </span>
                </div>

                {/* CTA Button */}
                <div className="mt-auto">
                  <Button
                    asChild
                    className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    <a
                      href={getWhatsAppLink(service.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Order Now
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
