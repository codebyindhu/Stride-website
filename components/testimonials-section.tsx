import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rahul S.",
    role: "Startup Founder",
    content: "Exceptional quality and remarkable value. The website exceeded all expectations. A truly premium experience.",
    rating: 5,
  },
  {
    name: "Priya M.",
    role: "College Student",
    content: "Professional service with attention to detail. My resume helped me land my dream internship.",
    rating: 5,
  },
  {
    name: "Amit K.",
    role: "Content Creator",
    content: "Outstanding video editing quality. The team understands the craft perfectly. Highly recommended.",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="bg-[#F2F2F2] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#C9A96E]">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#0A1F2F] sm:text-4xl lg:text-5xl">
            Client Experiences
          </h2>
          {/* Gold Divider */}
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="premium-card relative rounded-xl bg-white p-8 shadow-sm"
            >
              {/* Quote Icon */}
              <Quote className="mb-4 h-8 w-8 text-[#C9A96E]/30" />
              
              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-[#C9A96E] text-[#C9A96E]" />
                ))}
              </div>

              {/* Content */}
              <p className="mb-6 leading-relaxed text-[#64748B]">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Gold Divider */}
              <div className="mb-6 h-px w-10 bg-[#C9A96E]/30" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0A1F2F] text-sm font-medium text-[#C9A96E]">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <div className="font-medium text-[#0A1F2F]">{testimonial.name}</div>
                  <div className="text-sm text-[#64748B]">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
