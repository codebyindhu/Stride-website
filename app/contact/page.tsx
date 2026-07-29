"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { getContactWhatsAppLink, WHATSAPP_NUMBER } from "@/lib/services-data";
import { Mail, Phone, MessageCircle, MapPin, Clock, Send, ArrowRight } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappLink = getContactWhatsAppLink(
      formData.name,
      formData.email,
      formData.message
    );
    window.open(whatsappLink, "_blank");
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 py-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a question or need a custom quote? We&apos;re here to help you 24/7.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Contact Form */}
            <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
              <h2 className="mb-2 text-2xl font-bold text-card-foreground">
                Send us a Message
              </h2>
              <p className="mb-8 text-muted-foreground">
                Fill out the form below and we&apos;ll redirect you to WhatsApp for instant support.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-card-foreground"
                  >
                    Your Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="h-12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-card-foreground"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    className="h-12"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-card-foreground"
                  >
                    Service Needed / Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    placeholder="Tell us about the service you need..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Send className="h-5 w-5" />
                  Send via WhatsApp
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Quick Contact */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <h2 className="mb-6 text-2xl font-bold text-card-foreground">
                  Quick Contact
                </h2>

                <div className="space-y-6">
                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-4 rounded-xl border border-border p-4 transition-all hover:border-primary/30 hover:bg-primary/5"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary">
                        WhatsApp
                      </h3>
                      <p className="text-muted-foreground">+91 7013850764</p>
                      <span className="mt-1 inline-flex items-center gap-1 text-sm text-primary">
                        Chat Now
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </a>

                  {/* Phone */}
                  <button
                    onClick={() => window.open("tel:+917013850764", "_self")}
                    className="group flex w-full items-start gap-4 rounded-xl border border-border p-4 text-left transition-all hover:border-primary/30 hover:bg-primary/5 cursor-pointer"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary">
                        Phone
                      </h3>
                      <p className="text-muted-foreground">+91 7013850764</p>
                      <span className="mt-1 inline-flex items-center gap-1 text-sm text-primary">
                        Call Now
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </button>

                  {/* Email */}
                  <button
                    onClick={() => window.open("mailto:stride.customercaresupport.in@gmail.com", "_self")}
                    className="group flex w-full items-start gap-4 rounded-xl border border-border p-4 text-left transition-all hover:border-primary/30 hover:bg-primary/5 cursor-pointer"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-card-foreground group-hover:text-primary">
                        Email
                      </h3>
                      <p className="break-all text-muted-foreground">
                        stride.customercaresupport.in@gmail.com
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-sm text-primary">
                        Send Email
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </button>
                </div>
              </div>

              {/* Support Hours */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      24/7 Support Available
                    </h3>
                    <p className="text-muted-foreground">
                      We respond within minutes on WhatsApp
                    </p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground">
                      India & Worldwide
                    </h3>
                    <p className="text-muted-foreground">
                      Serving clients globally with affordable services
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-foreground">
            Prefer to Chat Directly?
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            Get instant responses and exclusive offers on WhatsApp
          </p>
          <Button
            asChild
            size="lg"
            className="mt-6 gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to know about your services from Stride website")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-5 w-5" />
              Start WhatsApp Chat
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}
