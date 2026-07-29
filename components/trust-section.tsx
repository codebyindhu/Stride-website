"use client";

import { Zap, Shield, Headphones, Smartphone, Sparkles } from "lucide-react";

const trustItems = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Get your website ready in just 3-5 days",
  },
  {
    icon: Shield,
    title: "Budget Friendly",
    description: "Premium quality at affordable prices",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Perfect on all devices and screens",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Always here to help via WhatsApp",
  },
];

export function TrustSection() {
  return (
    <section className="border-y border-border/50 bg-card py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Why Choose Us</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Trusted by <span className="text-gradient-gold">500+ Clients</span>
          </h2>
        </div>

        {/* Trust Items Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="card-premium group flex flex-col items-center rounded-2xl border border-border bg-background p-8 text-center"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:gold-glow">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
