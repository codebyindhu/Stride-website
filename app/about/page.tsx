import Link from "next/link";
import type { Metadata } from "next";
import { Button } from "@/components/ui/button";
import { 
  BadgeCheck, 
  Clock, 
  Shield, 
  Heart,
  Target,
  Users,
  Sparkles,
  ArrowRight,
  MessageCircle
} from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "About Us - Stride | Best Price Digital Services",
  description: "Learn about Stride - your trusted partner for digital services at the lowest prices. Our mission is to provide quality services with best price guarantee.",
};

const values = [
  {
    icon: BadgeCheck,
    title: "Best Price Guarantee",
    description: "We guarantee the lowest prices compared to any other platform. Get premium services without breaking the bank."
  },
  {
    icon: Clock,
    title: "Fast Delivery",
    description: "Quick turnaround times without compromising on quality. Most services delivered within 3-5 days."
  },
  {
    icon: Shield,
    title: "100% Genuine Services",
    description: "All our services are authentic and delivered by skilled professionals. No shortcuts, no compromises."
  },
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction is our priority. We're here to help you every step of the way with instant support."
  }
];

const stats = [
  { value: "50+", label: "Happy Customers" },
  { value: "50+", label: "Services Offered" },
  { value: "7", label: "Service Categories" },
  { value: "24/7", label: "Support Available" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">About Stride</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Your Trusted Partner for{" "}
              <span className="text-primary">Digital Services</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Stride is your one-stop destination for all digital and creative services. 
              We believe everyone deserves access to quality services at affordable prices.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
                <Target className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Our Mission</span>
              </div>
              <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
                Making Quality Services Accessible to Everyone
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                We started Stride with a simple mission: to provide premium digital services 
                at prices that everyone can afford. Whether you need a website, video editing, 
                travel bookings, or student services - we have got you covered.
              </p>
              <p className="mt-4 text-lg text-muted-foreground">
                Our team works tirelessly to ensure you get the best quality at the best price. 
                We are not just a service provider; we are your partners in success.
              </p>
              <div className="mt-8">
                <Button asChild size="lg" className="gap-2">
                  <Link href="/categories">
                    Explore Services
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
                >
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-secondary/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5">
              <Users className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Why Choose Us</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Our Core Values
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              These principles guide everything we do at Stride
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-card-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-primary to-primary/80 p-8 text-center sm:p-12">
            <h2 className="text-3xl font-bold text-primary-foreground sm:text-4xl">
              Get the lowest price compared to any other website — Guaranteed
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-primary-foreground/90">
              Contact us today and experience the Stride difference. Quality services, best prices, instant support.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                asChild
                size="lg"
                className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to know more about Stride services")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  Contact Us on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              >
                <Link href="/contact">
                  Visit Contact Page
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
