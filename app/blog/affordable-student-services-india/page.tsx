import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Affordable Student Services in India - Budget Help for Students | Stride",
  description: "Get affordable student services in India. Resume writing, portfolio creation, college projects, and more at the lowest prices. Perfect for budget-conscious students.",
  keywords: ["affordable student services", "student services India", "cheap resume writing", "college project help", "budget student services"],
};

export default function AffordableStudentServicesBlog() {
  const shareUrl = encodeURIComponent("https://stride-alldigitalservices.vercel.app/blog/affordable-student-services-india");
  const shareText = encodeURIComponent("Affordable student services for college students in India!");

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
            Student Services
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Affordable Student Services in India: Your Complete Guide
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Quality academic and career support services at prices that fit a student&apos;s budget.
          </p>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-semibold text-foreground">Why Students Need Affordable Services</h2>
          
          <p className="text-muted-foreground">
            Being a student in India means managing tight budgets while trying to excel academically and prepare for 
            your career. Whether you&apos;re looking for help with your <strong>resume</strong>, need a 
            <strong> professional portfolio</strong>, or require assistance with <strong>college projects</strong>, 
            the costs can add up quickly.
          </p>

          <p className="text-muted-foreground">
            That&apos;s where Stride comes in. We understand student budgets and offer <strong>affordable student services 
            online</strong> that don&apos;t compromise on quality. Our mission is to help every student succeed without 
            financial stress.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Our Student Services</h2>

          <h3 className="mt-6 text-xl font-semibold text-foreground">1. Resume Creation & Editing</h3>
          <p className="text-muted-foreground">
            Your resume is your first impression on potential employers. Our professional resume writing service 
            creates ATS-friendly resumes that highlight your skills, education, and experiences effectively. 
            We use industry-standard formats and optimize your resume for the specific roles you&apos;re targeting.
          </p>
          <ul className="text-muted-foreground">
            <li>ATS-optimized formatting</li>
            <li>Professional content writing</li>
            <li>Industry-specific keywords</li>
            <li>Multiple format options (PDF, Word)</li>
            <li>Quick 12-48 hour delivery</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">2. Portfolio Creation</h3>
          <p className="text-muted-foreground">
            Stand out from the competition with a stunning portfolio website. Whether you&apos;re a designer, developer, 
            writer, or creative professional, we create portfolios that showcase your best work and attract opportunities.
          </p>
          <ul className="text-muted-foreground">
            <li>Custom design tailored to your field</li>
            <li>Mobile-responsive layout</li>
            <li>Project showcases with descriptions</li>
            <li>Contact form integration</li>
            <li>SEO optimization</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">3. Cover Letter Writing</h3>
          <p className="text-muted-foreground">
            A compelling cover letter can make the difference between getting an interview and being overlooked. 
            Our writers craft personalized cover letters that complement your resume and highlight why you&apos;re 
            the perfect candidate.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-foreground">4. College Project Assistance</h3>
          <p className="text-muted-foreground">
            Struggling with your 2nd year project? We provide complete project solutions with comprehensive 
            documentation and reports. Our team ensures your project meets academic standards and is 
            presentation-ready.
          </p>
          <ul className="text-muted-foreground">
            <li>Complete project implementation</li>
            <li>Detailed project report</li>
            <li>Code documentation</li>
            <li>Presentation slides</li>
            <li>Viva preparation notes</li>
          </ul>

          <h3 className="mt-6 text-xl font-semibold text-foreground">5. PPT & Presentation Design</h3>
          <p className="text-muted-foreground">
            Make your presentations stand out with professional slide designs. We create visually appealing 
            PowerPoint presentations that effectively communicate your ideas and keep your audience engaged.
          </p>

          <h3 className="mt-6 text-xl font-semibold text-foreground">6. Assignment Help</h3>
          <p className="text-muted-foreground">
            Need help with assignments? We provide well-researched, properly formatted assignments delivered 
            on time. Our work includes proper citations and follows academic integrity guidelines.
          </p>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Why Choose Stride for Student Services?</h2>

          <div className="my-6 space-y-4">
            <div className="flex items-start gap-4 rounded-xl border border-border p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">1</div>
              <div>
                <h4 className="font-semibold text-foreground">Student-Friendly Prices</h4>
                <p className="mt-1 text-sm text-muted-foreground">We keep our prices low because we understand student budgets. Quality services shouldn&apos;t cost a fortune.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">2</div>
              <div>
                <h4 className="font-semibold text-foreground">Fast Turnaround</h4>
                <p className="mt-1 text-sm text-muted-foreground">We know deadlines are crucial. Most services are delivered within 12-48 hours for resumes and 3-5 days for other services.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">3</div>
              <div>
                <h4 className="font-semibold text-foreground">Professional Quality</h4>
                <p className="mt-1 text-sm text-muted-foreground">Despite affordable prices, we never compromise on quality. All work is done by experienced professionals.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-border p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">4</div>
              <div>
                <h4 className="font-semibold text-foreground">Revision Support</h4>
                <p className="mt-1 text-sm text-muted-foreground">Not satisfied? We offer free revisions until you&apos;re happy with the final result.</p>
              </div>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Pricing for Students</h2>
          
          <p className="text-muted-foreground">
            We believe in transparent pricing. Here&apos;s a comparison of market rates vs. Stride prices for student services:
          </p>

          <div className="my-8 overflow-hidden rounded-xl border border-border">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Service</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-foreground">Market Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-primary">Stride Offer</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">Resume Creation</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹999</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">Portfolio Website</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹1,999</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">College Project</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹2,999</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 text-sm text-muted-foreground">PPT Creation</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground line-through">₹799</td>
                  <td className="px-4 py-3 text-sm font-semibold text-primary">Contact for best price</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 className="mt-8 text-2xl font-semibold text-foreground">Get Started Today</h2>
          
          <p className="text-muted-foreground">
            Don&apos;t let budget constraints hold you back from achieving your academic and career goals. 
            Contact Stride today and get the professional help you need at prices you can afford. 
            Our <strong>affordable student services in India</strong> are designed specifically for students like you.
          </p>
        </div>

        {/* Share Buttons */}
        <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-border pt-8">
          <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Share2 className="h-4 w-4" />
            Share with friends:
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
            Contact us now for the best prices on student services.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="gap-2">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I need student services from Stride")}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                Order Now
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/categories/student-services">
                View All Student Services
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
              <p className="mt-1 text-sm text-muted-foreground">Affordable website solutions for everyone.</p>
            </Link>
            <Link
              href="/blog/best-digital-services-online"
              className="group rounded-xl border border-border p-4 transition-colors hover:border-primary/30"
            >
              <h4 className="font-medium text-foreground group-hover:text-primary">Best Digital Services Online</h4>
              <p className="mt-1 text-sm text-muted-foreground">Complete guide to digital services.</p>
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
