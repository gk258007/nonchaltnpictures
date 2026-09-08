"use client";

import React, { useState } from "react";
import Image from "next/image";

interface FilmPosterProps {
  /**
   * Path to the poster image.
   * To use your own poster:
   * 1. Place your image file in /public/images/ (e.g., /public/images/loveiscoldminus-poster.jpg)
   * 2. Pass the relative path here, or keep the default.
   */
  src?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

export default function FilmPoster({
  src = "/images/loveiscoldminus-poster.png",
  alt = "LoveIsColdMinus - Directed by Nonchalant Pictures",
  className = "",
  priority = false,
}: FilmPosterProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative group rounded-2xl overflow-hidden border border-neutral-800 bg-neutral-950 shadow-2xl transition-all duration-500 hover:border-neutral-700 hover:shadow-red-950/20 ${className}`}
      style={{ aspectRatio: "2/3" }}
    >
      {/* Corner Slate Markers */}
      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-neutral-500 z-20 pointer-events-none opacity-60" />
      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-neutral-500 z-20 pointer-events-none opacity-60" />
      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-neutral-500 z-20 pointer-events-none opacity-60" />
      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-neutral-500 z-20 pointer-events-none opacity-60" />

      {/* Top Banner overlay */}
      <div className="absolute top-0 inset-x-0 z-20 p-4 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between text-[11px] font-mono tracking-widest text-neutral-400">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
          PILOT PROJECT #01
        </span>
        <span className="text-neutral-500">NCP • BLR</span>
      </div>

      {/* Main Poster Image or SVG fallback */}
      {!hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          onError={() => setHasError(true)}
        />
      ) : (
        /* Rich SVG Fallback Poster */
        <div className="relative w-full h-full">
          <Image
            src="/images/loveiscoldminus-poster.svg"
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, 500px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      )}

      {/* Bottom Vignette & Film Title overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

      {/* Bottom Details Overlay */}
      <div className="absolute bottom-0 inset-x-0 p-5 z-20 space-y-1.5 text-left">
        <div className="text-[10px] font-mono uppercase tracking-widest text-red-400 font-semibold">
          Premieres September 26, 2026 • Sabha BLR • ₹99
        </div>
        <h3 className="clever-font text-2xl sm:text-3xl text-white tracking-wide leading-tight">
          LoveIsColdMinus
        </h3>
        <p className="text-[11px] font-mono text-neutral-400 line-clamp-2 leading-relaxed">
          Ideological collapse. Cohabitation under siege. An uncompromising pilot.
        </p>
      </div>
    </div>
  );
}
