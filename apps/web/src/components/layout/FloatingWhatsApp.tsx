"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  const phoneNumber = "919876543210";
  const defaultMessage = encodeURIComponent(
    "Namaste! I'm visiting the NAACHIYARS online store and would like assistance with your saree and textile collections."
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        title="Stylist & Order Support on WhatsApp"
        className="group flex items-center gap-2.5 bg-[#1A0B0E] hover:bg-[#780016] text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-lg border border-white/15 transition-all duration-300 hover:shadow-xl"
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[#25D366] text-white shrink-0">
          <MessageCircle className="w-4 h-4 fill-white" />
        </span>
        <span className="hidden sm:inline text-xs font-medium tracking-wide">
          Stylist Help
        </span>
      </a>
    </div>
  );
}
