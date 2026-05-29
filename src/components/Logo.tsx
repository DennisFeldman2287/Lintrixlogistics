import React from "react";

export function Logo({ className = "h-8" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* SVG Icon matching the logo style provided in the prompt */}
      <svg viewBox="0 0 120 100" className="h-full aspect-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* The Arrow (Up/Right) */}
        <path d="M50 20 L110 20 L110 80 L90 80 L90 40 L50 40 Z" fill="#0A2540" />
        {/* The swooping lines imitating the road */}
        <path d="M20 100 C 40 100, 70 70, 75 40 L 55 40 C 45 65, 30 75, 10 75 Z" fill="#0A2540" />
        <path d="M55 100 C 75 100, 95 80, 100 55 L 80 55 C 70 70, 60 80, 40 80 Z" fill="#0A2540" />
      </svg>
      {/* Text matching the brand */}
      <div className="flex flex-col justify-center">
        <span className="font-display font-bold text-[#0A2540] text-3xl leading-none tracking-tight">LINTRIX</span>
        <span className="font-sans font-bold text-[#0A2540] text-[0.65rem] leading-none tracking-[0.2em] mt-1">LOGISTICS</span>
      </div>
    </div>
  );
}
