"use client";

import { MessageCircle, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const WHATSAPP_NUMBER = "917013850764";

export function ContactSection() {
  return (
    <section id="contact-section" className="bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Have questions? We&apos;re here to help. Contact us anytime for the best prices.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* WhatsApp */}
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to know about services from Stride")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-500/10 text-green-500 transition-colors group-hover:bg-green-500 group-hover:text-white">
              <MessageCircle className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">WhatsApp</h3>
            <p className="mt-2 text-sm text-muted-foreground">Quick responses</p>
            <p className="mt-1 text-sm font-medium text-primary">Chat Now</p>
          </a>

          {/* Phone */}
          <button
            onClick={() => window.open("tel:+917013850764", "_self")}
            className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg cursor-pointer w-full"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Phone className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Call Us</h3>
            <p className="mt-2 text-sm text-muted-foreground">+91 70138 50764</p>
            <p className="mt-1 text-sm font-medium text-primary">Call Now</p>
          </button>

          {/* Email */}
          <button
            onClick={() => window.open("mailto:stride.customercaresupport.in@gmail.com", "_self")}
            className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg cursor-pointer w-full"
          >
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <Mail className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Email</h3>
            <p className="mt-2 text-sm text-muted-foreground">Send a message</p>
            <p className="mt-1 text-sm font-medium text-primary">Email Us</p>
          </button>

          {/* Support Hours */}
          <div className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Clock className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Support</h3>
            <p className="mt-2 text-sm text-muted-foreground">Available 24/7</p>
            <p className="mt-1 text-sm font-medium text-primary">Always Online</p>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button asChild size="lg" className="gap-2">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to order services from Stride")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Order Now
            </a>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/contact">
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
