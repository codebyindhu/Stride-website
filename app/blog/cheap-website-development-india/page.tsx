import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Cheap Website Development in India - Affordable Web Design | Stride",
  description: "Get professional website development at the lowest price in India. Learn why affordable websites are possible and how Stride delivers quality at budget prices.",
  keywords: ["cheap website development India", "affordable web design", "low cost website India", "budget website development", "cheap website design"],
};

export default function CheapWebsiteDevelopmentBlog() {
  const shareUrl = encodeURIComponent("https://stride-alldigitalservices.vercel.app/blog/cheap-website-development-india");
  const shareText = encodeURIComponent("Check out this article on cheap website development in India!");

  return (
    <article className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Website Development
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Cheap Website Development in India: Quality at Affordable Prices
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Discover why professional websites don&apos;t have to cost a fortune and how Indian developers deliver world-class quality at budget-friendly prices.
          </p>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-foreground">Why Cheap Website Development is Possible in India</h2>
          
          <p className="text-muted-foreground">
            India has become the global hub for <strong>affordable website development</strong> without compromising on quality. 
            The combination of highly skilled developers, lower operational costs, and competitive market conditions makes it 
            possible to offer <strong>cheap website development services</strong> that rival expensive international agencies.
          </p>

          <p className="text-muted-foreground">
            At Stride, we leverage these advantages to provide <strong>low cost website design in India</strong> that meets 
            international standards. Our team of experienced developers uses the latest technologies including React, Next.js, 
            and modern CSS frameworks to create stunning, responsive websites.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Benefits of Budget Website Development</h2>

          <h3 className="mt-6 text-xl font-semibold text-foreground">1. Professional Quality at Lower Prices</h3>
          <p className="text-muted-foreground">
            Just because a website is affordable doesn&apos;t mean it lacks quality. Our <strong>budget digital solutions</strong> 
            include all the features you need: responsive design, SEO optimization, fast loading speeds, and modern aesthetics. 
            We use premium tools and technologies that larger agencies use, but at a fraction of the cost.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-foreground">2. Quick Turnaround Time</h3>
          <p className="text-muted-foreground">
            Our streamlined development process means you get your website faster. Most static websites are delivered within 
            2-3 days, while custom projects take 3-5 days. This efficiency helps keep costs low while maintaining quality.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-foreground">3. No Hidden Costs</h3>
          <p className="text-muted-foreground">
            When we quote a price, that&apos;s what you pay. There are no hidden fees, no surprise charges, and no upselling. 
            Our transparent pricing makes <strong>cheap website development</strong> truly affordable for startups and small businesses.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Pricing Comparison</h2>
          
          <div className="my-8 overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Service</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Market Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Stride Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">Static Website</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹2,999</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">Custom Website</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹4,999</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">E-commerce Website</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹9,999+</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">What&apos;s Included in Our Cheap Website Packages</h2>
          
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li>Responsive design that works on all devices</li>
            <li>SEO-optimized structure for better Google rankings</li>
            <li>Fast loading speeds for better user experience</li>
            <li>Modern, professional design templates</li>
            <li>Free revisions until you&apos;re satisfied</li>
            <li>24/7 customer support</li>
          </ul>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Get Started Today</h2>
          
          <p className="text-muted-foreground">
            Ready to get a professional website at the lowest price? Contact Stride today and let us help you establish 
            your online presence without breaking the bank. Our <strong>affordable web design services</strong> are 
            perfect for startups, freelancers, small businesses, and individuals.
          </p>
        </div>

        {/* Share Buttons */}
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-8">
          <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Share2 className="h-4 w-4" />
            Share this article:
          </span>
          <a
            href={`https://wa.me/?text=${shareText}%20${shareUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#25D366]/90"
          >
            WhatsApp
          </a>
          <a
            href={`https://t.me/share/url?url=${shareUrl}&text=${shareText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0088cc] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#0088cc]/90"
          >
            Telegram
          </a>
        </div>

        {/* CTA Section */}
        <div className="mt-12 rounded-2xl bg-primary/5 p-8 text-center">
          <h3 className="text-xl font-bold text-foreground">Ready to Get Your Affordable Website?</h3>
          <p className="mt-2 text-muted-foreground">
            Contact us now for the best prices on website development in India.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want cheap website development from Stride")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Order Now
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/categories/website-tech">
                View All Website Services
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Related Links */}
        <div className="mt-12">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Related Articles</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <Link
              href="/blog/best-digital-services-online"
              className="group rounded-xl border border-border p-4 transition-colors hover:border-primary/30"
            >
              <h4 className="font-medium text-foreground group-hover:text-primary">Best Digital Services Online</h4>
              <p className="mt-1 text-sm text-muted-foreground">Explore all types of digital services available at Stride.</p>
            </Link>
            <Link
              href="/blog/affordable-student-services-india"
              className="group rounded-xl border border-border p-4 transition-colors hover:border-primary/30"
            >
              <h4 className="font-medium text-foreground group-hover:text-primary">Affordable Student Services</h4>
              <p className="mt-1 text-sm text-muted-foreground">Budget-friendly services for college students.</p>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
