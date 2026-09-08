import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Contact & Inquiries | Nonchalant Pictures",
  description:
    "Get in touch with Nonchalant Pictures for screening inquiries, collaborations, and press regarding LoveIsColdMinus.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-red-600 selection:text-white font-mono">
      <Navbar />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full text-left space-y-10">
        
        {/* Heading */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3.5 py-1 rounded-full border border-red-900/50">
            CONNECT WITH US
          </div>
          <h1 className="clever-font text-4xl sm:text-5xl text-white tracking-wide">
            CONTACT NONCHALANT PICTURES
          </h1>
          <p className="text-neutral-400 text-sm max-w-xl leading-relaxed">
            Have questions about the upcoming <strong>LoveIsColdMinus</strong> screening at Sabha BLR, press inquiries, or artistic collaborations? Reach out directly.
          </p>
        </div>

        {/* Contact Information Card */}
        <div className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xl">
          
          <div className="border-b border-neutral-900 pb-5">
            <span className="text-[11px] text-neutral-500 uppercase tracking-widest block">
              Studio &amp; Collective
            </span>
            <p className="text-lg text-white font-bold mt-1">Nonchalant Pictures</p>
            <p className="text-xs text-neutral-400 mt-0.5">Independent Cinema Production &amp; Curation</p>
          </div>

          <div className="border-b border-neutral-900 pb-5">
            <span className="text-[11px] text-neutral-500 uppercase tracking-widest block">
              Direct Email
            </span>
            <p className="text-lg text-red-400 font-bold mt-1">
              <a href="mailto:filmmakersprodc@gmail.com" className="hover:underline">
                filmmakersprodc@gmail.com
              </a>
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              For screening attendance queries, press kits, or collaboration proposals.
            </p>
          </div>

          <div className="border-b border-neutral-900 pb-5">
            <span className="text-[11px] text-neutral-500 uppercase tracking-widest block">
              Base of Operations
            </span>
            <p className="text-base text-white font-semibold mt-1">Bengaluru, Karnataka, India</p>
            <p className="text-xs text-neutral-400 mt-0.5">
              Screening Venue for Sept 26, 2026: <strong>Sabha BLR</strong>
            </p>
          </div>

          <div>
            <span className="text-[11px] text-neutral-500 uppercase tracking-widest block">
              Online Profiles
            </span>
            <div className="flex flex-wrap gap-4 pt-2 text-xs">
              <a
                href="https://boxd.it/YyDq"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-white underline flex items-center gap-1"
              >
                <span>Letterboxd (LoveIsColdMinus)</span>
                <span>↗</span>
              </a>
              <span>•</span>
              <a
                href="https://www.instagram.com/nonchalantpictures/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-300 hover:text-white underline flex items-center gap-1"
              >
                <span>Instagram</span>
                <span>↗</span>
              </a>
              <span>•</span>
              <a
                href="https://tally.so/r/KYElKz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-400 hover:text-red-300 underline flex items-center gap-1"
              >
                <span>RSVP Gateway</span>
                <span>↗</span>
              </a>
            </div>
          </div>

        </div>

        {/* Quick Screening Card */}
        <div className="border border-neutral-800 bg-neutral-900/40 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-white font-bold text-sm">
              Attending LoveIsColdMinus Screening?
            </div>
            <div className="text-xs text-neutral-400">
              September 26, 2026 • 11:00 AM red carpet @ Sabha BLR
            </div>
          </div>
          <a
            href="https://tally.so/r/KYElKz"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider transition-all"
          >
            Submit RSVP →
          </a>
        </div>

        <div className="text-center pt-2">
          <Link href="/" className="text-neutral-500 hover:text-white text-xs underline">
            ← Back to Nonchalant Pictures Home
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
