import React from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FilmPoster from "@/components/FilmPoster";

export const metadata = {
  title: "Nonchalant Pictures | No Rules Just Art • LoveIsColdMinus",
  description:
    "Nonchalant Pictures - To provide real art. LoveIsColdMinus: Cooking. Will Serve Soon. Screening on September 26, 2026, 10 AM at Sabha BLR (₹99/person).",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-red-600 selection:text-white">
      <Navbar />

      <main className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-16 flex flex-col items-center">
        
        {/* ========================================================= */}
        {/* 1. HERO SECTION: THE VISION */}
        {/* ========================================================= */}
        <section className="w-full max-w-3xl mx-auto text-center space-y-6 pt-2 sm:pt-6 pb-10">
          {/* Logo */}
          <div className="relative w-64 sm:w-96 mx-auto h-20 sm:h-32">
            <Image
              src="/title_NCP.png"
              alt="Nonchalant Pictures"
              fill
              sizes="(max-width: 768px) 256px, 384px"
              className="object-contain"
              priority
            />
          </div>

          {/* Ethos Tagline */}
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-red-400 bg-red-950/40 border border-red-900/50 px-3.5 py-1 rounded-full font-bold">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
            NO RULES JUST ART
          </div>

          <h1 className="clever-font text-3xl sm:text-6xl text-white tracking-wide leading-none white-glow">
            NO RULES JUST ART
          </h1>

          <p className="font-mono text-neutral-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Nonchalant Pictures exists to <strong>provide real art</strong>. Unfiltered by commercial mandates, focus groups, or algorithmic formulas.
          </p>
        </section>

        {/* ========================================================= */}
        {/* 2. THE MAIN MOVIE ELEMENT (PILOT + SCREENING + ONE-LINER) */}
        {/* ========================================================= */}
        <section id="pilot" className="w-full mt-4 scroll-mt-24">
          <div className="border border-neutral-800 bg-gradient-to-b from-neutral-950 via-[#0a0a0a] to-[#070707] rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8">
            
            {/* Header Slate */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-5 text-left font-mono">
              <div className="space-y-1">
                <span className="text-xs uppercase tracking-widest text-neutral-400 font-bold block">
                  PILOT PROJECT
                </span>
                <h2 className="clever-font text-3xl sm:text-5xl text-white tracking-wide leading-tight red-glow">
                  LoveIsColdMinus: Cooked.
                </h2>
                <div className="clever-font text-xl sm:text-2xl text-neutral-400 tracking-wider">
                  Ready to Serve.
                </div>
              </div>

              <div className="self-start sm:self-center">
                <Link
                  href="/movie/loveiscoldminus"
                  className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-lg shadow-red-600/20"
                >
                  <span>View Film Page &amp; RSVP</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Showcase Grid: Poster + One-Liner + Screening Announcement */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left font-mono">
              
              {/* Poster Column (Clickable directly to Movie Page) */}
              <div className="lg:col-span-5 w-full max-w-xs mx-auto lg:max-w-none group">
                <Link href="/movie/loveiscoldminus" className="block relative cursor-pointer" title="Click to view movie details & RSVP">
                  <FilmPoster
                    src="/images/loveiscoldminus-poster.png"
                    alt="LoveIsColdMinus Official Poster"
                  />
                  <div className="mt-2 text-center text-[11px] text-neutral-400 group-hover:text-white transition-colors flex items-center justify-center gap-1">
                    <span>Click poster to open movie page &amp; RSVP</span>
                    <span>→</span>
                  </div>
                </Link>
              </div>

              {/* Details Column: One-Liner & Screening Essentials */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* One-Liner */}
                <div className="border border-neutral-800/90 bg-black/60 rounded-2xl p-5 sm:p-6 space-y-2">
                  <span className="text-[11px] text-red-400 uppercase tracking-widest font-bold block">
                    The One-Liner
                  </span>
                  <blockquote className="cinema-font text-base sm:text-lg text-neutral-100 leading-relaxed italic border-l-2 border-red-500 pl-3.5">
                    "A long-term couple’s cohabitation is violently disrupted when they discover their love is fatally undermined by irreconcilable ideological differences, a crisis amplified when the man’s abused sister moves in, forcing the entire household to confront their divergent views on marriage, trauma, and control."
                  </blockquote>
                </div>

                {/* Screening Announcement Box */}
                <div className="border-2 border-red-900/60 bg-red-950/20 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-red-900/40 pb-2.5">
                    <span className="text-xs uppercase tracking-widest text-red-400 font-bold flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                      PREMIERE SCREENING ANNOUNCEMENT
                    </span>
                    <span className="text-xs font-bold text-white bg-red-900/80 px-2.5 py-0.5 rounded">
                      ₹99 / PERSON
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-neutral-500 uppercase block text-[10px]">Date</span>
                      <span className="text-white font-bold block">Sept 26, 2026</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 uppercase block text-[10px]">Time</span>
                      <span className="text-red-400 font-bold block">11:00 AM red carpet</span>
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <span className="text-neutral-500 uppercase block text-[10px]">Venue</span>
                      <span className="text-white font-bold block">Sabha BLR</span>
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <Link
                      href="/movie/loveiscoldminus"
                      className="bg-white hover:bg-neutral-200 text-black font-bold py-2.5 px-5 rounded-xl text-xs uppercase tracking-wider transition-all shadow-md"
                    >
                      Movie Details &amp; RSVP (₹99) →
                    </Link>

                    <a
                      href="https://tally.so/r/KYElKz"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-red-600 hover:bg-red-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs uppercase tracking-wider transition-all"
                    >
                      Direct RSVP ↗
                    </a>

                    <a
                      href="https://boxd.it/YyDq"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-300 hover:text-[#00e054] text-xs underline inline-flex items-center gap-1 ml-auto"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#00e054]"></span>
                      Letterboxd ↗
                    </a>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. THE VISION (CONCISE & UNCOMPROMISING) */}
        {/* ========================================================= */}
        <section id="vision" className="w-full mt-20 text-left font-mono scroll-mt-24">
          <div className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-10 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3 py-1 rounded border border-red-900/50">
                The Ethos
              </span>
              <h2 className="clever-font text-3xl sm:text-4xl text-white">
                THE VISION: NO RULES JUST ART
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm max-w-xl leading-relaxed">
                Cinema in its purest form. Freedom from commercial templates, studio interference, and artificial endings.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                <span className="text-red-400 font-bold text-base">01</span>
                <h4 className="text-white font-bold text-sm">Real Art</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Refusing to reduce storytelling to safe, predictable content for algorithms.
                </p>
              </div>

              <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                <span className="text-red-400 font-bold text-base">02</span>
                <h4 className="text-white font-bold text-sm">No Rules</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  The narrative dictates the structure. No creative compromises.
                </p>
              </div>

              <div className="bg-black/60 border border-neutral-800 p-4 rounded-xl space-y-1.5">
                <span className="text-red-400 font-bold text-base">03</span>
                <h4 className="text-white font-bold text-sm">Bengaluru Roots</h4>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  Exploring the quiet domestic and ideological fractures of contemporary urban India.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
