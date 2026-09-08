import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "RSVP for Screening | LoveIsColdMinus • Nonchalant Pictures",
  description:
    "Register for the official screening of LoveIsColdMinus on September 26, 2026, 11:00 AM red carpet at Sabha BLR. Screening pass: ₹99/person RSVP.",
};

export default function RsvpPage() {
  const tallyUrl = "https://tally.so/r/KYElKz";
  const letterboxdUrl = "https://boxd.it/YyDq";
  const mapsUrl = "https://maps.google.com/?q=Sabha+BLR+Bengaluru";

  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-red-600 selection:text-white font-mono">
      <Navbar />

      <main className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex flex-col items-center text-left">
        
        {/* Header */}
        <div className="w-full space-y-4 text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3.5 py-1 rounded-full border border-red-900/50">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            PREMIERE SCREENING REGISTRATION
          </div>

          <h1 className="clever-font text-3xl sm:text-6xl text-white tracking-wide leading-tight">
            RSVP: LOVEISCOLDMINUS
          </h1>

          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Nonchalant Pictures invites you to the exclusive community screening of our debut pilot project. Pass is ₹99 / person with prior RSVP.
          </p>
        </div>

        {/* Screening Details Summary Slate */}
        <div className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl p-6 sm:p-8 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          <div className="space-y-1">
            <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">
              🗓️ When
            </span>
            <div className="text-white font-bold text-base">September 26, 2026</div>
            <div className="text-red-400 font-semibold">11:00 AM red carpet</div>
          </div>

          <div className="space-y-1">
            <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">
              📍 Where
            </span>
            <div className="text-white font-bold text-base">Sabha BLR</div>
            <div className="text-neutral-400">Bengaluru, Karnataka</div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-white underline inline-flex items-center gap-1 pt-1"
            >
              <span>View Map</span>
              <span>↗</span>
            </a>
          </div>

          <div className="space-y-1">
            <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">
              🎟️ Admission Pass
            </span>
            <div className="text-red-400 font-bold text-base">₹99 / Person</div>
            <div className="text-neutral-400">Intimate venue capacity</div>
          </div>
        </div>

        {/* Tally Embedded RSVP Form & Direct Link */}
        <div className="w-full bg-black border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="bg-neutral-900/90 border-b border-neutral-800 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              <span>Official Registration Form</span>
            </div>
            
            <a
              href={tallyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-neutral-200 text-black font-bold py-2 px-4 rounded-lg uppercase tracking-wider text-[11px] transition-all no-underline"
            >
              Open in New Window ↗
            </a>
          </div>

          {/* Iframe embed of Tally */}
          <div className="w-full h-[650px] bg-neutral-950">
            <iframe
              src={tallyUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              title="LoveIsColdMinus RSVP Form"
              className="w-full h-full border-none"
            ></iframe>
          </div>
        </div>

        {/* Links to Letterboxd and Movie Info */}
        <div className="w-full mt-10 pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-4">
            <Link href="/movie/loveiscoldminus" className="text-white hover:underline">
              View Film Dossier &amp; Synopsis →
            </Link>
            <span>•</span>
            <a
              href={letterboxdUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00e054] hover:underline flex items-center gap-1"
            >
              <span>Letterboxd [boxd.it/YyDq]</span>
              <span>↗</span>
            </a>
          </div>

          <Link href="/" className="text-neutral-500 hover:text-white underline">
            ← Back to Nonchalant Pictures Home
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
