"use client";

import { useState } from "react";

const WHATSAPP_NUMBER = "919400000000"; // Replace with actual number
const WHATSAPP_MESSAGE = "Hello! I'd like to enquire about your architectural services.";

export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 group"
    >
      {/* Tooltip label */}
      <span
        className={`hidden md:block text-xs tracking-wide text-charcoal bg-cream shadow-md px-3 py-2 rounded-sm whitespace-nowrap transition-all duration-300 ${
          hovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2 pointer-events-none"
        }`}
      >
        Chat with us
      </span>

      {/* Button */}
      <div className="relative w-14 h-14 rounded-full bg-[#25D366] shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300">
        {/* Pulse ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
        {/* WhatsApp SVG */}
        <svg
          viewBox="0 0 32 32"
          fill="white"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 relative z-10"
          aria-hidden="true"
        >
          <path d="M16 2C8.268 2 2 8.268 2 16c0 2.49.651 4.826 1.788 6.854L2 30l7.374-1.766A13.93 13.93 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2Zm0 25.6a11.56 11.56 0 0 1-5.894-1.612l-.422-.252-4.374 1.048 1.068-4.254-.276-.436A11.54 11.54 0 0 1 4.4 16C4.4 9.59 9.59 4.4 16 4.4S27.6 9.59 27.6 16 22.41 27.6 16 27.6Zm6.338-8.674c-.347-.174-2.056-1.014-2.375-1.13-.318-.116-.55-.174-.781.174-.232.347-.897 1.13-1.1 1.362-.202.231-.405.26-.752.087-.347-.174-1.465-.54-2.79-1.72-1.031-.919-1.727-2.054-1.93-2.401-.202-.347-.022-.535.152-.708.156-.155.347-.405.52-.607.174-.202.232-.347.347-.578.116-.232.058-.434-.029-.607-.087-.174-.781-1.883-1.07-2.579-.282-.677-.569-.585-.781-.596l-.665-.012c-.232 0-.607.087-.925.434-.318.347-1.215 1.187-1.215 2.895s1.244 3.356 1.418 3.588c.174.231 2.449 3.74 5.934 5.244.83.358 1.477.572 1.982.732.832.265 1.59.228 2.188.138.668-.1 2.056-.84 2.347-1.652.29-.811.29-1.507.203-1.652-.086-.144-.318-.231-.665-.405Z" />
        </svg>
      </div>
    </a>
  );
}
