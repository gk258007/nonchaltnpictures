import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full border-t border-neutral-900 bg-black text-neutral-400 py-14 px-4 sm:px-8 mt-24 text-left font-mono">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

        {/* Brand & Manifest */}
        <div className="md:col-span-2 space-y-4">
          <div className="relative w-48 h-10">
            <Image
              src="/title_NCP.png"
              alt="Nonchalant Pictures"
              fill
              className="object-contain"
            />
          </div>

          <div className="inline-block border border-red-900/50 bg-red-950/20 text-red-400 text-[11px] px-2.5 py-0.5 rounded tracking-widest uppercase font-bold">
            NO RULES JUST ART
          </div>

          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed max-w-md">
            Nonchalant Pictures is an independent cinema collective founded in Bengaluru with a singular mandate: to provide real art. Free from commercial interference, algorithmic compromise, and industry dogma.
          </p>

          <div className="pt-1 text-xs text-neutral-500">
            Current Focus: <span className="text-neutral-300">Pilot Project #01 — LoveIsColdMinus</span> (Cooking. Will Serve Soon.)
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h4 className="text-white text-xs font-bold tracking-widest uppercase border-b border-neutral-800 pb-2">
            The Cinema
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/movie/loveiscoldminus" className="hover:text-white transition-colors">
                LoveIsColdMinus (Pilot)
              </Link>
            </li>
            <li>
              <Link href="/movie/loveiscoldminus" className="hover:text-white transition-colors text-red-400">
                Screening: Sabha BLR (Sept 26 • ₹99)
              </Link>
            </li>
            <li>
              <a
                href="https://tally.so/r/KYElKz"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                RSVP via Tally (₹99) ↗
              </a>
            </li>
            <li>
              <a
                href="https://boxd.it/YyDq"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Log on Letterboxd ↗
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com/nonchalantpictures/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Follow on Instagram ↗
              </a>
            </li>
            <li>
              <Link href="/#vision" className="hover:text-white transition-colors">
                Vision & Manifesto
              </Link>
            </li>
          </ul>
        </div>

        {/* Collective & Contact */}
        <div className="space-y-3">
          <h4 className="text-white text-xs font-bold tracking-widest uppercase border-b border-neutral-800 pb-2">
            The Collective
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/about" className="hover:text-white transition-colors">
                About Nonchalant Pictures
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white transition-colors">
                Inquiries & Collaborations
              </Link>
            </li>
            <li>
              <a
                href="https://maps.google.com/?q=Sabha+BLR+Bengaluru"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Venue: Sabha BLR ↗
              </a>
            </li>
            <li>
              <Link href="/rsvp" className="hover:text-white transition-colors">
                Screening Gateway
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-neutral-500 gap-4">
        <p className="m-0">
          © {new Date().getFullYear()} Nonchalant Pictures. Real Art Only. No Rules Just Art.
        </p>
        <div className="flex items-center gap-3 text-[11px] text-neutral-400">
          <span>Bengaluru, Karnataka, India</span>
          <span>•</span>
          <span className="text-neutral-400">Sabha BLR Screening: Sept 26, 2026</span>
        </div>
      </div>
    </footer>
  );
}
