import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";

export function SEOContentSection() {
  return (
    <section className="bg-muted/30 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Global Badge */}
          <div className="mb-8 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2">
              <Globe className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">Serving Clients Worldwide</span>
            </div>
          </div>

          {/* Main SEO Content */}
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
              Best Digital Services at Lowest Price - India & Worldwide
            </h2>
            
            <p className="mt-4 text-muted-foreground">
              Looking for <strong>cheap website development in India</strong>? Stride offers the most 
              <strong> affordable digital services online</strong> with a 100% best price guarantee. 
              Whether you need a professional website, student services, or travel bookings, we provide 
              <strong> budget digital solutions</strong> that don&apos;t compromise on quality. We proudly 
              serve clients <strong>worldwide</strong> with the same exceptional service and pricing.
            </p>

            <p className="mt-4 text-muted-foreground">
              Our <strong>low cost website design</strong> services are perfect for startups, 
              small businesses, and individuals globally who want a professional online presence without 
              breaking the bank. We specialize in creating modern, responsive websites that look great 
              on all devices and are optimized for search engines.
            </p>

            <h3 className="mt-8 text-xl font-semibold text-foreground">
              Why Choose Stride for Affordable Online Services?
            </h3>

            <ul className="mt-4 space-y-2 text-muted-foreground">
              <li>
                <strong>Best Price Guarantee:</strong> We offer the lowest prices compared to any other 
                website. If you find a better price, we&apos;ll match it!
              </li>
              <li>
                <strong>Quality Work:</strong> Despite our affordable prices, we never compromise on 
                quality. All our services are delivered by professionals.
              </li>
              <li>
                <strong>Fast Delivery:</strong> Most services are delivered within 3-5 days. Need it 
                faster? Contact us for express delivery options.
              </li>
              <li>
                <strong>Global Service:</strong> We work with international clients and provide 
                affordable services globally with 24/7 support.
              </li>
            </ul>

            <h3 className="mt-8 text-xl font-semibold text-foreground">
              Our Most Popular Affordable Services
            </h3>

            <p className="mt-4 text-muted-foreground">
              From <strong>affordable student services online</strong> like resume writing and portfolio 
              creation to professional <strong>cheap website development</strong>, we cover all your 
              digital needs. Our services include video editing, social media content creation, travel 
              bookings, customized gifts, and much more - available to clients in India and internationally.
            </p>

            {/* Urgency Text */}
            <div className="mt-8 rounded-xl bg-primary/10 p-4 text-center">
              <p className="font-semibold text-primary">
                Limited time best prices! Chat now for instant deals.
              </p>
            </div>

            {/* Internal Links */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link 
                href="/categories" 
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Explore All Services
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link 
                href="/blog" 
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Read Our Blog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link 
                href="/contact" 
                className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/20"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
