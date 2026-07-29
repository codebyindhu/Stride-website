import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/services-data";
import { Video, Code, Heart, Plane, GraduationCap, Gift, Laptop, ArrowRight, BadgeCheck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Affordable Digital Services in India | Stride Best Deals",
  description: "Explore all our affordable digital services. Cheap website development, video editing, student services, travel bookings, customized gifts. Best price guaranteed worldwide!",
  keywords: ["affordable digital services", "cheap website development", "budget services India", "low cost digital solutions"],
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  video: Video,
  code: Code,
  heart: Heart,
  plane: Plane,
  graduation: GraduationCap,
  gift: Gift,
  laptop: Laptop,
};

export default function CategoriesPage() {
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
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
              <BadgeCheck className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Lowest Price Guaranteed</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              All Categories
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Browse our complete range of digital and creative services
            </p>
            {/* Sales Message */}
            <div className="mt-6 rounded-xl bg-gradient-to-r from-primary/10 via-primary/5 to-primary/10 p-4">
              <p className="text-base font-semibold text-foreground">
                Get the lowest price compared to any other website — <span className="text-primary">Guaranteed</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = iconMap[category.icon] || Laptop;
              return (
                <Link
                  key={category.id}
                  href={`/categories/${category.id}`}
                  prefetch={true}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl"
                >
                  {/* Category Image */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    
                    {/* Icon Overlay */}
                    <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg">
                      <Icon className="h-6 w-6" />
                    </div>

                    {/* Popular Badge */}
                    {category.id === "couples-space" && (
                      <div className="absolute right-4 top-4 rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-lg">
                        Most Popular
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="mb-3 text-xl font-semibold text-card-foreground">
                      {category.name}
                    </h2>
                    <p className="mb-6 flex-1 text-muted-foreground">
                      {category.description}
                    </p>

                    {/* Services List Preview */}
                    <div className="mb-6 space-y-2">
                      {category.services.slice(0, 3).map((service) => (
                        <div
                          key={service.id}
                          className="flex items-center gap-2 text-sm text-muted-foreground"
                        >
                          <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                          {service.name}
                        </div>
                      ))}
                      {category.services.length > 3 && (
                        <div className="text-sm font-medium text-primary">
                          +{category.services.length - 3} more services
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-border pt-4">
                      <span className="text-sm font-medium text-foreground">
                        {category.services.length} Services
                      </span>
                      <span className="flex items-center gap-1 text-sm font-medium text-primary transition-transform group-hover:translate-x-1">
                        Explore
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
