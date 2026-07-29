import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Cheap Website Development in India - Pricing, Tips & Best Deals | Stride Blog",
  description: "Read our blog for tips on cheap website development in India, affordable digital services, and student services. Get the best deals on all digital solutions worldwide.",
  keywords: ["cheap website development India", "affordable digital services blog", "budget website tips", "low cost web design guide", "student services India"],
};

const blogPosts = [
  {
    slug: "cheap-website-development-india",
    title: "Cheap Website Development in India: Quality at Affordable Prices",
    description: "Discover why professional websites don't have to cost a fortune and how Indian developers deliver world-class quality at budget-friendly prices.",
    category: "Website Development",
    date: "2024",
  },
  {
    slug: "best-digital-services-online",
    title: "Best Digital Services Online: Complete Guide to Affordable Solutions",
    description: "Everything you need to know about digital services and why Stride is your best choice for quality work at budget prices.",
    category: "Digital Services",
    date: "2024",
  },
  {
    slug: "affordable-student-services-india",
    title: "Affordable Student Services in India: Your Complete Guide",
    description: "Quality academic and career support services at prices that fit a student's budget.",
    category: "Student Services",
    date: "2024",
  },
];

export default function BlogPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Stride Blog
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Tips, guides, and insights on getting the best digital services at affordable prices.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg"
            >
              <div className="mb-4 inline-flex w-fit items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                {post.category}
              </div>
              <h2 className="text-xl font-semibold text-card-foreground group-hover:text-primary">
                {post.title}
              </h2>
              <p className="mt-3 flex-1 text-muted-foreground">
                {post.description}
              </p>
              <div className="mt-4 flex items-center gap-2 text-sm font-medium text-primary">
                Read More
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 rounded-2xl bg-primary/5 p-8 text-center">
          <h2 className="text-2xl font-bold text-foreground">Need Help with a Service?</h2>
          <p className="mt-2 text-muted-foreground">
            Contact us on WhatsApp for the best prices on all digital services.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-medium text-foreground transition-colors hover:bg-muted"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
