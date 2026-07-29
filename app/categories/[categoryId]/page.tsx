import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, getCategoryById, getWhatsAppLink, WHATSAPP_NUMBER } from "@/lib/services-data";
import { Button } from "@/components/ui/button";
import { Video, Code, Heart, Plane, GraduationCap, Gift, Laptop, Clock, ArrowLeft, MessageCircle, Sparkles, BadgeCheck, Shield, Zap, Headphones, CheckCircle } from "lucide-react";
import type { Metadata } from "next";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  video: Video,
  code: Code,
  heart: Heart,
  plane: Plane,
  graduation: GraduationCap,
  gift: Gift,
  laptop: Laptop,
};

export async function generateStaticParams() {
  return categories.map((category) => ({
    categoryId: category.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}): Promise<Metadata> {
  const { categoryId } = await params;
  const category = getCategoryById(categoryId);
  
  if (!category) {
    return {
      title: "Category Not Found - Stride",
    };
  }

  return {
    title: `${category.name} - Best Prices in India | Stride`,
    description: `${category.description}. Get the lowest prices guaranteed with fast delivery. Contact us on WhatsApp for exclusive offers.`,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categoryId: string }>;
}) {
  const { categoryId } = await params;
  const category = getCategoryById(categoryId);

  if (!category) {
    notFound();
  }

  const Icon = iconMap[category.icon] || Laptop;

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-muted/30 py-16">
        <div className="absolute inset-0 -z-10">
          <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/categories"
            prefetch={true}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            All Categories
          </Link>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
            {/* Icon */}
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
              <Icon className="h-10 w-10" />
            </div>

            {/* Content */}
            <div className="flex-1">
              {/* Lowest Price Badge */}
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
                <BadgeCheck className="h-4 w-4" />
                <span className="text-sm font-medium">Lowest Price Guaranteed</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                {category.name}
              </h1>
              <p className="mt-3 text-lg text-muted-foreground">
                {category.description}
              </p>
              <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{category.services.length} Services</span>
                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>Fast Delivery</span>
                <span className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>Best Prices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sales Message Banner */}
      <section className="bg-gradient-to-r from-primary via-primary/90 to-primary py-4">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-lg font-semibold text-primary-foreground">
            Get the lowest price compared to any other website — Guaranteed
          </p>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-b border-border bg-muted/30 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">100% Genuine Services</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">Fast Delivery</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">Best Price Guarantee</span>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Headphones className="h-5 w-5 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground">Customer Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((service) => (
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
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading="eager"
                  />
                  {/* Lowest Price Badge */}
                  <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
                    <BadgeCheck className="h-3 w-3" />
                    Lowest Price
                  </div>
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-xl font-semibold text-card-foreground">
                    {service.name}
                  </h3>
                  <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
                    {service.description}
                  </p>

                  {/* Delivery Time */}
                  <div className="mb-4 flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {service.deliveryTime}
                  </div>

                  {/* Pricing - Updated */}
                  <div className="mb-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <div className="flex flex-col gap-2">
                      {service.marketPrice && (
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-muted-foreground">Present Market Price -</span>
                          <span className="text-lg font-semibold text-muted-foreground line-through">
                            ₹{service.marketPrice}
                          </span>
                        </div>
                      )}
                      {service.priceNote && (
                        <span className="text-sm text-muted-foreground">
                          {service.priceNote}
                        </span>
                      )}
                      <span className="text-sm font-medium text-primary">
                        Want our price? Click Order to get lowest price
                      </span>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex gap-2">
                    <Button
                      asChild
                      className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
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
                    <Button
                      asChild
                      variant="outline"
                      className="border-primary/20 hover:bg-primary/5"
                    >
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I want to know more about ${service.name} from Stride website`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Contact Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-foreground">
            Ready to get started? Contact us now!
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            Get personalized quotes and the best prices on WhatsApp
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <a
                href={getWhatsAppLink(`services from ${category.name} category`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Order Now
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Us
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
