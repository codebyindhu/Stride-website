import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { categories, getCategoryById, getServiceById, getWhatsAppLink, WHATSAPP_NUMBER } from "@/lib/services-data";
import { Button } from "@/components/ui/button";
import { Clock, ArrowLeft, MessageCircle, Check, Sparkles, Shield, Zap, BadgeCheck, CheckCircle, Headphones, Share2, Send } from "lucide-react";
import type { Metadata } from "next";

export async function generateStaticParams() {
  const paths: { categoryId: string; serviceId: string }[] = [];
  
  categories.forEach((category) => {
    category.services.forEach((service) => {
      paths.push({
        categoryId: category.id,
        serviceId: service.id,
      });
    });
  });

  return paths;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categoryId: string; serviceId: string }>;
}): Promise<Metadata> {
  const { categoryId, serviceId } = await params;
  const service = getServiceById(categoryId, serviceId);
  const category = getCategoryById(categoryId);

  if (!service || !category) {
    return {
      title: "Service Not Found - Stride",
    };
  }

  return {
    title: `${service.name} - Best Price in India | ${category.name} | Stride`,
    description: `${service.description}. Get the lowest prices guaranteed with fast delivery. Contact us on WhatsApp for exclusive offers.`,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ categoryId: string; serviceId: string }>;
}) {
  const { categoryId, serviceId } = await params;
  const category = getCategoryById(categoryId);
  const service = getServiceById(categoryId, serviceId);

  if (!category || !service) {
    notFound();
  }

  const features = [
    "Professional Quality",
    "Fast Turnaround",
    "Unlimited Revisions",
    "24/7 Support",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <section className="border-b border-border bg-muted/30 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-foreground">Categories</Link>
            <span>/</span>
            <Link href={`/categories/${category.id}`} className="hover:text-foreground">
              {category.name}
            </Link>
            <span>/</span>
            <span className="text-foreground">{service.name}</span>
          </nav>
        </div>
      </section>

      {/* Sales Message Banner */}
      <section className="bg-gradient-to-r from-primary via-primary/90 to-primary py-3">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-base font-semibold text-primary-foreground">
            Get the lowest price compared to any other website — Guaranteed
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href={`/categories/${category.id}`}
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to {category.name}
          </Link>

          <div className="grid gap-12 lg:grid-cols-2">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={service.image}
                alt={service.name}
                fill
                className="object-cover"
                priority
              />
              {/* Lowest Price Badge */}
              <div className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-bold text-primary-foreground shadow-lg">
                <BadgeCheck className="h-4 w-4" />
                Lowest Price Guaranteed
              </div>
            </div>

            {/* Details */}
            <div className="flex flex-col">
              {/* Title */}
              <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                {service.name}
              </h1>

              {/* Category Badge */}
              <div className="mt-3">
                <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {category.name}
                </span>
              </div>

              {/* Description */}
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              {/* Premium Pricing Card */}
              <div className="mt-8 overflow-hidden rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-card via-card to-primary/5">
                {/* Header */}
                <div className="border-b border-primary/10 bg-primary/5 px-6 py-3">
                  <div className="flex items-center justify-center gap-2">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-primary">Lowest Price Guaranteed</span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="text-center sm:text-left">
                      {service.marketPrice && (
                        <div className="flex flex-col gap-1">
                          <span className="text-sm text-muted-foreground">Present Market Price</span>
                          <span className="text-3xl font-bold text-muted-foreground line-through">
                            ₹{service.marketPrice}
                          </span>
                        </div>
                      )}
                      {service.priceNote && (
                        <p className="text-sm text-muted-foreground">
                          {service.priceNote}
                        </p>
                      )}
                      <p className="mt-3 text-base font-medium text-primary">
                        Want our price? Click Order to get lowest price
                      </p>
                    </div>
                    <div className="text-center sm:text-right">
                      <span className="text-sm text-muted-foreground">Delivery</span>
                      <div className="flex items-center gap-2 text-foreground">
                        <Clock className="h-5 w-5 text-primary" />
                        <span className="text-lg font-semibold">{service.deliveryTime}</span>
                      </div>
                    </div>
                  </div>

                  {/* CTA Buttons */}
                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <Button
                      asChild
                      size="lg"
                      className="flex-1 gap-2 bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      <a
                        href={getWhatsAppLink(service.name)}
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
                      className="gap-2 border-primary/20 hover:bg-primary/5"
                    >
                      <a
                        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Hi, I have a question about ${service.name} from Stride website`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Contact Us
                      </a>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mt-8">
                <h3 className="mb-4 text-lg font-semibold text-foreground">What&apos;s Included</h3>
                <div className="grid grid-cols-2 gap-3">
                  {features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-muted-foreground">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
                        <Check className="h-3 w-3 text-primary" />
                      </div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 flex flex-wrap gap-4">
                <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>100% Genuine</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm">
                  <Zap className="h-4 w-4 text-primary" />
                  <span>Fast Delivery</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-sm">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span>Best Price</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="mt-8 border-t border-border pt-6">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Share2 className="h-4 w-4" />
                    Share this service:
                  </span>
                  <div className="flex gap-2">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(`Check out ${service.name} at lowest price: https://stride-alldigitalservices.vercel.app/categories/${categoryId}/${serviceId}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-110"
                      aria-label="Share on WhatsApp"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </a>
                    <a
                      href={`https://t.me/share/url?url=${encodeURIComponent(`https://stride-alldigitalservices.vercel.app/categories/${categoryId}/${serviceId}`)}&text=${encodeURIComponent(`Check out ${service.name} at lowest price!`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0088cc] text-white transition-transform hover:scale-110"
                      aria-label="Share on Telegram"
                    >
                      <Send className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="border-t border-border bg-muted/20 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-foreground">
              {service.name} - Affordable {category.name} in India
            </h2>
            
            {/* Extended Description if available */}
            {service.extendedDescription && (
              <p className="mt-4 text-muted-foreground">
                {service.extendedDescription}
              </p>
            )}
            
            <p className="mt-4 text-muted-foreground">
              Looking for <strong>affordable {service.name.toLowerCase()}</strong> services in India? 
              Stride offers the <strong>best price guaranteed</strong> on all {category.name.toLowerCase()} services. 
              Our professional team delivers high-quality work with fast turnaround times, making us the 
              preferred choice for <strong>budget digital solutions</strong> in India.
            </p>
            <p className="mt-4 text-muted-foreground">
              With <strong>cheap {service.name.toLowerCase()} services</strong> and a commitment to quality, 
              we ensure you get the best value for your money. Whether you&apos;re a student, entrepreneur, 
              or business owner, our <strong>low cost {category.name.toLowerCase()}</strong> are designed 
              to meet your needs without breaking the bank.
            </p>
            
            {/* Internal Links for SEO */}
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Explore All Services
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Read Our Blog
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="border-y border-border bg-muted/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-center text-2xl font-bold text-foreground">Why Choose Stride?</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
            <div className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle className="h-6 w-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">100% Genuine Services</span>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">Best Price Guarantee</span>
            </div>
            <div className="flex flex-col items-center gap-3 rounded-xl bg-card p-6 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Headphones className="h-6 w-6 text-primary" />
              </div>
              <span className="font-semibold text-foreground">Customer Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-primary py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-primary-foreground">
            Ready to get started? Contact us now!
          </h2>
          <p className="mt-2 text-primary-foreground/80">
            Exclusive WhatsApp offers available for all services
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="gap-2 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
            >
              <a
                href={getWhatsAppLink(service.name)}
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

      {/* Related Services */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-8 text-2xl font-bold text-foreground">
            More from {category.name}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {category.services
              .filter((s) => s.id !== service.id)
              .slice(0, 4)
              .map((relatedService) => (
                <Link
                  key={relatedService.id}
                  href={`/categories/${category.id}/${relatedService.id}`}
                  className="group overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Image
                      src={relatedService.image}
                      alt={relatedService.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-xs font-medium text-primary-foreground">
                      <BadgeCheck className="h-3 w-3" />
                      Best Price
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-card-foreground group-hover:text-primary">
                      {relatedService.name}
                    </h3>
                    <span className="mt-1 block text-sm text-primary">
                      Click for pricing
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
