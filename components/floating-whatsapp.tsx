"use client";

import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/services-data";

export function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#1E3A4F] bg-[#0A1F2F] text-[#94A3B8] transition-colors hover:border-[#C9A96E] hover:text-[#C9A96E]"
        aria-label="Close WhatsApp button"
      >
        <X className="h-4 w-4" />
      </button>
      
      {/* WhatsApp Button - Elegant Gold Border */}
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi, I am interested in your services")}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C9A96E] bg-[#0A1F2F] text-[#C9A96E] shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#C9A96E] hover:text-[#0A1F2F]"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
