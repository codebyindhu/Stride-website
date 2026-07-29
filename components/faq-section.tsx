"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "We offer premium digital services including website development, video editing, student services (resumes, portfolios), logo design, content creation, and travel bookings. All at affordable prices with guaranteed quality."
  },
  {
    question: "What are your pricing options?",
    answer: "Our pricing is designed to be accessible while maintaining premium quality. Website development starts at competitive rates, and we offer custom quotes for complex projects. Contact us for a personalized estimate."
  },
  {
    question: "How long does delivery take?",
    answer: "Most services are delivered within 3-5 business days. For urgent requirements, we offer expedited delivery options. We prioritize both speed and quality in every project."
  },
  {
    question: "Do you work with international clients?",
    answer: "Yes, we proudly serve clients worldwide. Our team is equipped to handle projects across different time zones with seamless communication and timely delivery."
  },
  {
    question: "What makes Stride different?",
    answer: "We combine premium quality with accessible pricing. Our attention to detail, fast turnaround times, and dedicated support ensure every client receives an exceptional experience."
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-[#0A1F2F] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block text-sm font-medium uppercase tracking-widest text-[#C9A96E]">
            FAQ
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#F2F2F2] sm:text-4xl">
            Common Questions
          </h2>
          {/* Gold Divider */}
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent" />
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={cn(
                "overflow-hidden rounded-lg border transition-all duration-300",
                openIndex === index 
                  ? "border-[#C9A96E]/30 bg-[#142D42]" 
                  : "border-[#1E3A4F] bg-transparent"
              )}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left"
              >
                <h3 className="pr-4 font-medium text-[#F2F2F2]">
                  {faq.question}
                </h3>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 flex-shrink-0 text-[#C9A96E] transition-transform duration-300",
                    openIndex === index && "rotate-180"
                  )}
                />
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300",
                  openIndex === index ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-sm leading-relaxed text-[#94A3B8]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
