"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full border-b border-neutral-900 bg-black/90 backdrop-blur-md sticky top-0 z-50 py-3.5 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Ethos Badge */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative w-36 sm:w-44 h-9 transition-transform group-hover:scale-[1.02]">
              <Image
                src="/title_NCP.png"
                alt="Nonchalant Pictures"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>
          <span className="hidden md:inline-flex items-center text-[10px] font-mono tracking-widest text-neutral-400 bg-neutral-900/80 border border-neutral-800 px-2.5 py-1 rounded-full">
            NO RULES JUST ART
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-xs font-mono tracking-wider text-neutral-400">
          <Link href="/#pilot" className="hover:text-white transition-colors">
            PILOT PROJECT
          </Link>
          <Link href="/movie/loveiscoldminus" className="hover:text-white transition-colors text-neutral-200 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
            LOVEISCOLDMINUS
          </Link>
          <Link href="/#vision" className="hover:text-white transition-colors">
            VISION
          </Link>
          <a
            href="https://boxd.it/YyDq"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors flex items-center gap-1 text-neutral-300"
          >
            LETTERBOXD
            <span className="text-[10px]">↗</span>
          </a>
        </nav>

        {/* Right Action: RSVP Button */}
        <div className="hidden sm:flex items-center gap-3">
          <Link
            href="/movie/loveiscoldminus"
            className="bg-red-600 hover:bg-red-500 text-white font-semibold text-xs tracking-wider px-4 py-2 rounded-lg transition-all transform hover:-translate-y-0.5 shadow-lg shadow-red-600/20 font-mono uppercase"
          >
            MOVIE &amp; RSVP (₹99)
          </Link>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-neutral-300 hover:text-white p-2 text-xl font-mono focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-3 pt-3 border-t border-neutral-900 flex flex-col gap-3 font-mono text-xs tracking-wider text-neutral-300 bg-black/95 px-2 py-4 rounded-xl">
          <Link
            href="/#pilot"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-neutral-900 rounded transition-colors"
          >
            PILOT PROJECT (COOKING)
          </Link>
          <Link
            href="/movie/loveiscoldminus"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-neutral-900 rounded transition-colors text-red-400 font-semibold"
          >
            ● LOVEISCOLDMINUS (FILM &amp; RSVP)
          </Link>
          <Link
            href="/#vision"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-neutral-900 rounded transition-colors"
          >
            VISION: NO RULES JUST ART
          </Link>
          <a
            href="https://boxd.it/YyDq"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 hover:bg-neutral-900 rounded transition-colors flex items-center justify-between"
          >
            <span>LOG ON LETTERBOXD</span>
            <span>↗</span>
          </a>
          <Link
            href="/about"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-neutral-900 rounded transition-colors"
          >
            ABOUT NONCHALANT PICTURES
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-neutral-900 rounded transition-colors"
          >
            CONTACT
          </Link>
          <div className="pt-2">
            <Link
              href="/movie/loveiscoldminus"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 rounded text-xs uppercase tracking-wider"
            >
              MOVIE &amp; RSVP (₹99)
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
