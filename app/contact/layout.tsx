import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us - Get Best Price Quote | Stride Digital Services",
  description: "Contact Stride for the best prices on digital services. 24/7 WhatsApp support, instant quotes, and fast delivery. Serving clients in India and worldwide.",
  keywords: ["contact stride", "digital services quote", "WhatsApp support", "affordable services contact"],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
