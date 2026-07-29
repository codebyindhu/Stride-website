import { DollarSign, Zap, Shield, Headphones } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Affordable Luxury",
    description: "Premium quality services at prices that respect your budget.",
  },
  {
    icon: Zap,
    title: "Swift Delivery",
    description: "Most services delivered within 24 hours. Quality work, on time.",
  },
  {
    icon: Shield,
    title: "Trusted Expertise",
    description: "Hundreds of satisfied clients worldwide. Excellence guaranteed.",
  },
  {
    icon: Headphones,
    title: "Always Available",
    description: "Round-the-clock support via WhatsApp. We are here for you.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="bg-[#0A1F2F] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#C9A96E]">
            Why Choose Us
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#F2F2F2] sm:text-4xl lg:text-5xl">
            The Stride Difference
          </h2>
          {/* Gold Divider */}
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
        </div>

        {/* Features Grid - 4 Columns */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="premium-card group relative rounded-xl border border-[#1E3A4F] bg-[#142D42] p-8 text-center"
            >
              {/* Minimal Icon */}
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#C9A96E]/30 bg-[#C9A96E]/10">
                <feature.icon className="h-6 w-6 text-[#C9A96E]" />
              </div>

              {/* Content */}
              <h3 className="mb-3 text-base font-semibold text-[#F2F2F2]">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">
                {feature.description}
              </p>

              {/* Gold accent line on hover */}
              <div className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-[#C9A96E] transition-all duration-300 group-hover:w-12" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
