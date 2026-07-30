import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MessageCircle } from "lucide-react";
import { categories, WHATSAPP_NUMBER } from "@/lib/services-data";

export function Footer() {
  const quickLinks = [
    { href: "/", label: "Home" },
    { href: "/categories", label: "Services" },
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  const topCategories = categories.slice(0, 4);

  return (
    <footer className="border-t border-[#1E3A4F] bg-[#0A1F2F]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-lg border border-[#C9A96E]/30">
                <Image
                  src="/stride-logo.jpg"
                  alt="Stride"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <span className="font-serif text-2xl font-medium text-[#C9A96E]">Stride</span>
            </Link>
            <p className="text-sm leading-relaxed text-[#94A3B8]">
              Premium digital services crafted with precision. Elevating businesses worldwide with affordable excellence.
            </p>
            {/* Gold Divider */}
            <div className="h-px w-16 bg-gradient-to-r from-[#C9A96E] to-transparent" />
            {/* Owner */}
            <p className="text-xs font-medium tracking-wider text-[#C9A96E]">
              Owned and Developped by Indhu & Krishna
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-widest text-[#C9A96E]">
              Navigation
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-[#F2F2F2]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-widest text-[#C9A96E]">
              Services
            </h3>
            <ul className="space-y-4">
              {topCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/categories/${category.id}`}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-[#F2F2F2]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-xs font-medium uppercase tracking-widest text-[#C9A96E]">
              Get in Touch
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#94A3B8] transition-colors hover:text-[#F5F5F0]"
                >
                  <MessageCircle className="h-4 w-4 text-[#C9A96E]" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="tel:+917013850764"
                  className="flex items-center gap-3 text-sm text-[#94A3B8] transition-colors hover:text-[#F5F5F0]"
                >
                  <Phone className="h-4 w-4 text-[#C9A96E]" />
                  +91 7013850764
                </a>
              </li>
              <li>
                <a
                  href="mailto:stride.customercaresupport.in@gmail.com"
                  className="flex items-center gap-3 text-sm text-[#94A3B8] transition-colors hover:text-[#F5F5F0]"
                >
                  <Mail className="h-4 w-4 text-[#C9A96E]" />
                  Email Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-[#1E3A4F] pt-8">
          <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
            <p className="text-sm text-[#94A3B8]">
              © {new Date().getFullYear()} Stride. All rights reserved.
            </p>
            <p className="text-sm text-[#C9A96E]">
              Premium Digital Services
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
