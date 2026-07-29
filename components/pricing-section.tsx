"use client";

import { Button } from "@/components/ui/button";
import { Check, MessageCircle, Star, Sparkles } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

const plans = [
  {
    name: "Starter",
    price: "999",
    description: "Perfect for personal websites and portfolios",
    features: [
      "Single Page Website",
      "Mobile Responsive",
      "Basic SEO Setup",
      "Contact Form",
      "3-Day Delivery",
      "1 Revision",
    ],
    popular: false,
  },
  {
    name: "Business",
    price: "1999",
    description: "Ideal for small businesses and startups",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive",
      "Advanced SEO",
      "Contact Form + WhatsApp",
      "Social Media Integration",
      "2-Day Delivery",
      "3 Revisions",
    ],
    popular: true,
  },
  {
    name: "Premium",
    price: "3999",
    description: "Complete solution for growing businesses",
    features: [
      "Up to 10 Pages",
      "Premium Design",
      "Full SEO Optimization",
      "Admin Dashboard",
      "Payment Integration",
      "Priority Support",
      "Unlimited Revisions",
    ],
    popular: false,
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="bg-background py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Simple Pricing</span>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Choose Your <span className="text-gradient-gold">Perfect Plan</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Affordable website packages designed for every budget. No hidden fees.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`card-premium relative rounded-2xl border p-8 ${
                plan.popular
                  ? "border-primary bg-primary/5 gold-glow"
                  : "border-border bg-card"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1 rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                    <Star className="h-4 w-4 fill-current" />
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="mb-6 text-center">
                <h3 className="text-xl font-bold text-foreground">{plan.name}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              </div>

              {/* Price */}
              <div className="mb-8 text-center">
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-semibold text-muted-foreground">₹</span>
                  <span className={`text-5xl font-bold ${plan.popular ? "text-gradient-gold" : "text-foreground"}`}>
                    {plan.price}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">one-time payment</p>
              </div>

              {/* Features */}
              <ul className="mb-8 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="h-5 w-5 flex-shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button
                asChild
                className={`w-full gap-2 py-6 text-base font-semibold ${
                  plan.popular
                    ? "bg-primary text-primary-foreground hover:bg-primary/90 gold-glow-hover"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I'm interested in the ${plan.name} website package at ₹${plan.price}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Get Started
                </a>
              </Button>
            </div>
          ))}
        </div>

        {/* Custom Quote */}
        <div className="mt-12 text-center">
          <p className="text-muted-foreground">
            Need a custom solution?{" "}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I need a custom website quote")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary hover:underline"
            >
              Contact us for a custom quote
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
