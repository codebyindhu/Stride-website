import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Best Digital Services Online - Affordable Solutions | Stride",
  description: "Discover the best digital services online at lowest prices. From video editing to website development, Stride offers all digital solutions under one roof.",
  keywords: ["best digital services", "digital services online", "affordable digital services", "online services India", "digital solutions"],
};

export default function BestDigitalServicesBlog() {
  const shareUrl = encodeURIComponent("https://stride-alldigitalservices.vercel.app/blog/best-digital-services-online");
  const shareText = encodeURIComponent("Discover the best digital services online at lowest prices!");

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
            Digital Services
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Best Digital Services Online: Complete Guide to Affordable Solutions
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about digital services and why Stride is your best choice for quality work at budget prices.
          </p>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-foreground">What Are Digital Services?</h2>
          
          <p className="text-muted-foreground">
            <strong>Digital services</strong> encompass a wide range of online solutions that help individuals and businesses 
            establish and grow their digital presence. From <strong>website development</strong> to <strong>video editing</strong>, 
            <strong>content creation</strong> to <strong>graphic design</strong>, digital services cover everything you need to 
            succeed in the online world.
          </p>

          <p className="text-muted-foreground">
            At Stride, we provide the <strong>best digital services at lowest price</strong> in India. Our comprehensive 
            platform offers 50+ services across 7 categories, making us your one-stop solution for all digital needs.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Types of Digital Services We Offer</h2>

          <h3 className="mt-6 text-xl font-semibold text-foreground">1. Content Creation & Editing</h3>
          <p className="text-muted-foreground">
            Our content creation services include Instagram Reels editing, YouTube video editing, thumbnail design, 
            caption writing, and podcast editing. We help creators and businesses produce engaging content that 
            drives engagement and grows their audience.
          </p>
          <ul className="text-muted-foreground">
            <li>Instagram Reels & YouTube Shorts Editing</li>
            <li>Full YouTube Video Editing</li>
            <li>Thumbnail Design</li>
            <li>AI Voice Over Services</li>
            <li>Podcast Editing</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">2. Website & Tech Services</h3>
          <p className="text-muted-foreground">
            From simple static websites to complex e-commerce platforms, our <strong>cheap website development services</strong> 
            cover all your web needs. We use modern technologies like React and Next.js to create fast, responsive, 
            and SEO-friendly websites.
          </p>
          <ul className="text-muted-foreground">
            <li>Custom Website Development</li>
            <li>Static Websites & Landing Pages</li>
            <li>E-commerce Websites</li>
            <li>UI/UX Design</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">3. Student Services</h3>
          <p className="text-muted-foreground">
            We understand students need <strong>affordable online services</strong> for their academic and career needs. 
            Our student services include resume writing, portfolio creation, college project assistance, and presentation design.
          </p>
          <ul className="text-muted-foreground">
            <li>Professional Resume Creation</li>
            <li>Portfolio Website Development</li>
            <li>College Project Reports</li>
            <li>PPT/Presentation Design</li>
            <li>Assignment Help</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">4. Travel & Booking Services</h3>
          <p className="text-muted-foreground">
            Planning a trip? We offer hassle-free booking services for flights, trains, buses, and hotels at 
            competitive prices. Our travel experts find the best deals for your journey.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-foreground">5. Customized Gifts</h3>
          <p className="text-muted-foreground">
            Make special moments memorable with our personalized gift services. From custom photo frames to 
            printed t-shirts and surprise boxes, we help you create unique gifts for your loved ones.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Why Choose Stride for Digital Services?</h2>

          <div className="my-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border p-4">
              <h4 className="font-semibold text-foreground">Best Price Guarantee</h4>
              <p className="mt-2 text-sm text-muted-foreground">We offer the lowest prices in the market. Find a better price? We&apos;ll match it!</p>
            </div>
            <div className="rounded-xl border border-border p-4">
              <h4 className="font-semibold text-foreground">Quality Assurance</h4>
              <p className="mt-2 text-sm text-muted-foreground">Professional quality work delivered by experienced experts.</p>
            </div>
            <div className="rounded-xl border border-border p-4">
              <h4 className="font-semibold text-foreground">Fast Delivery</h4>
              <p className="mt-2 text-sm text-muted-foreground">Most services delivered within 3-5 days. Express options available.</p>
            </div>
            <div className="rounded-xl border border-border p-4">
              <h4 className="font-semibold text-foreground">24/7 Support</h4>
              <p className="mt-2 text-sm text-muted-foreground">Our support team is always available to assist you.</p>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">How to Get Started</h2>
          
          <ol className="text-muted-foreground">
            <li><strong>Browse Services:</strong> Explore our categories and find the service you need.</li>
            <li><strong>Contact Us:</strong> Click &quot;Order Now&quot; to connect with us on WhatsApp.</li>
            <li><strong>Get a Quote:</strong> We&apos;ll provide you the best price for your requirements.</li>
            <li><strong>Receive Delivery:</strong> Get your completed work within the promised timeframe.</li>
          </ol>

          <p className="mt-6 text-muted-foreground">
            Don&apos;t settle for expensive services when you can get the same quality at a fraction of the cost. 
            Stride is your trusted partner for all <strong>budget digital solutions</strong> in India.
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
          <h3 className="text-xl font-bold text-foreground">Ready to Get Started?</h3>
          <p className="mt-2 text-muted-foreground">
            Contact us now for the best prices on all digital services.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I want to know about digital services from Stride")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Get Best Price
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/categories">
                Explore All Services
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
              href="/blog/cheap-website-development-india"
              className="group rounded-xl border border-border p-4 transition-colors hover:border-primary/30"
            >
              <h4 className="font-medium text-foreground group-hover:text-primary">Cheap Website Development India</h4>
              <p className="mt-1 text-sm text-muted-foreground">Affordable website solutions for businesses.</p>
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
