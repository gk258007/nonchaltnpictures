"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import FilmPoster from "@/components/FilmPoster";

// ============================================================================
// MOVIE CONFIGURATION & ASSET PATHS
// You can easily update the poster path or details here!
// ============================================================================
export const MOVIE_CONFIG = {
  title: "LoveIsColdMinus",
  tagline: "Cooked. Ready to Serve.",
  status: "Post-Production Complete / Pre-Release Screening",
  pilotNumber: "Pilot Project 01",
  posterPath: "/images/loveiscoldminus-poster.png",
  oneLiner:
    "A long-term couple’s cohabitation is violently disrupted when they discover their love is fatally undermined by irreconcilable ideological differences, a crisis amplified when the man’s abused sister moves in, forcing the entire household to confront their divergent views on marriage, trauma, and control.",
  screeningDate: "September 26, 2026",
  screeningTime: "11:00 AM red carpet",
  ticketPrice: "₹99 / person",
  venueName: "Sabha BLR",
  venueCity: "Bengaluru, Karnataka, India",
  tallyRsvpUrl: "https://tally.so/r/KYElKz",
  letterboxdUrl: "https://boxd.it/YyDq",
  cast: [
    { name: "Chethan", role: "Arjun" },
    { name: "Bhuvana", role: "Meghana" },
    { name: "Labhya S", role: "Anjali" },
    { name: "Shravan rai", role: "Nikhil" },
    { name: "Prakhya", role: "Ankitha" },
    { name: "Arundati", role: "Nirmala" },
  ],
  crew: [
    { name: "Gnanesh K", role: "Director & Writer" },
    { name: "Shraavan", role: "Writer" },
    { name: "Oshon", role: "Writer" },
    { name: "Ravi munimara", role: "Editor" },
    { name: "Samrat", role: "Cinematography" },
    { name: "Poornachandra K", role: "Music and Sound" },
    { name: "Suraj B", role: "Color Grading" },
    { name: "Shravan rai", role: "Assistant Director" },
    { name: "Oshon", role: "Assistant Director" },
    { name: "Yogesh S", role: "Lighting" },
  ],
  mapsUrl: "https://maps.google.com/?q=Sabha+BLR+Bengaluru",
  calendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=LoveIsColdMinus+Screening+-+Nonchalant+Pictures&dates=20260926T043000Z/20260926T073000Z&details=Screening+of+LoveIsColdMinus+by+Nonchalant+Pictures.+RSVP:+https://tally.so/r/KYElKz+Letterboxd:+https://boxd.it/YyDq&location=Sabha+BLR,+Bengaluru,+India",
};

export default function MovieDetailView() {
  const [showEmbedForm, setShowEmbedForm] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <article className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12 space-y-16 font-mono text-left">
      
      {/* ========================================================= */}
      {/* 1. TOP BREADCRUMB & BACK NAV */}
      {/* ========================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400 border-b border-neutral-900 pb-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="hover:text-white transition-colors">
            NONCHALANT PICTURES
          </Link>
          <span>/</span>
          <span className="text-neutral-500">PILOT PROJECT 01</span>
          <span>/</span>
          <span className="text-white font-bold uppercase">{MOVIE_CONFIG.title}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <span>{copied ? "✓ Copied Link" : "🔗 Share Film"}</span>
          </button>
          <span>•</span>
          <Link href="/" className="hover:text-white underline">
            ← Back to Home
          </Link>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. HERO: POSTER + SYNOPSIS + QUICK ACTIONS */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
        
        {/* Left Column: Film Poster */}
        <div className="lg:col-span-5 w-full max-w-sm mx-auto lg:max-w-none space-y-3">
          <FilmPoster
            src={MOVIE_CONFIG.posterPath}
            alt={`${MOVIE_CONFIG.title} Official Poster`}
            priority
          />
          <div className="text-[11px] text-neutral-500 text-center">
            Poster image configurable in <code className="text-neutral-400">{MOVIE_CONFIG.posterPath}</code>
          </div>
        </div>

        {/* Right Column: Title, Logline & Premiere Invitation */}
        <div className="lg:col-span-7 space-y-8">
          
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="bg-red-950/60 text-red-400 border border-red-900/50 px-3 py-1 rounded-full font-bold uppercase tracking-widest">
                PILOT PROJECT #01
              </span>
              <span className="bg-neutral-900 text-neutral-400 border border-neutral-800 px-3 py-1 rounded-full">
                COOKING. WILL SERVE SOON.
              </span>
            </div>

            <h1 className="clever-font text-4xl sm:text-6xl text-white tracking-wide leading-tight red-glow">
              {MOVIE_CONFIG.title}
            </h1>

            <div className="text-neutral-400 text-sm italic">
              A Nonchalant Pictures Production • Directed &amp; Developed in Bengaluru
            </div>
          </div>

          {/* THE LOGLINE / ONE-LINER BLOCK */}
          <div className="border border-neutral-800 bg-neutral-950/90 rounded-2xl p-6 sm:p-7 space-y-3 shadow-xl">
            <span className="text-[11px] text-red-400 uppercase tracking-widest font-bold block">
              Official Logline / One-Liner
            </span>
            <p className="cinema-font text-base sm:text-xl text-neutral-100 leading-relaxed italic border-l-2 border-red-500 pl-4">
              "{MOVIE_CONFIG.oneLiner}"
            </p>
          </div>

          {/* SCREENING NOTICE CALLOUT */}
          <div className="border-2 border-red-600/50 bg-gradient-to-br from-red-950/20 via-neutral-950 to-black p-6 rounded-2xl space-y-5">
            <div className="flex items-center justify-between gap-2 border-b border-neutral-800 pb-3">
              <span className="text-xs uppercase tracking-widest text-red-400 font-bold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                COMMUNITY PREMIERE ANNOUNCEMENT
              </span>
              <span className="text-xs font-bold bg-red-950 text-red-300 px-3 py-1 rounded border border-red-800">
                {MOVIE_CONFIG.ticketPrice}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="text-neutral-500 block uppercase">Date &amp; Time</span>
                <span className="text-white font-bold text-sm block">
                  {MOVIE_CONFIG.screeningDate}
                </span>
                <span className="text-red-400 font-semibold">
                  {MOVIE_CONFIG.screeningTime}
                </span>
              </div>
              <div>
                <span className="text-neutral-500 block uppercase">Venue</span>
                <span className="text-white font-bold text-sm block">
                  {MOVIE_CONFIG.venueName}
                </span>
                <span className="text-neutral-400">
                  {MOVIE_CONFIG.venueCity}
                </span>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-neutral-500 block uppercase">Pass</span>
                <span className="text-white font-bold text-sm block">
                  {MOVIE_CONFIG.ticketPrice}
                </span>
                <span className="text-neutral-400">
                  RSVP
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={MOVIE_CONFIG.tallyRsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg shadow-red-600/30 flex items-center gap-1.5"
              >
                <span>RSVP ({MOVIE_CONFIG.ticketPrice})</span>
                <span>↗</span>
              </a>

              <button
                onClick={() => setShowEmbedForm(!showEmbedForm)}
                className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 px-4 rounded-xl text-xs uppercase tracking-wider border border-neutral-800 transition-colors"
              >
                {showEmbedForm ? "Hide Form" : "Embed RSVP Form"}
              </button>

              <a
                href={MOVIE_CONFIG.letterboxdUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 hover:bg-neutral-800 text-neutral-300 py-3 px-4 rounded-xl text-xs uppercase tracking-wider border border-neutral-800 transition-colors flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#00e054]"></span>
                <span>Letterboxd</span>
                <span className="text-[10px]">↗</span>
              </a>
            </div>
          </div>

          {/* Embedded Tally Form (Optional expansion) */}
          {showEmbedForm && (
            <div className="border border-neutral-800 bg-neutral-950 p-4 rounded-2xl space-y-3 transition-all">
              <div className="flex items-center justify-between text-xs text-neutral-400 pb-2 border-b border-neutral-800">
                <span>Official Registration Form</span>
                <button
                  onClick={() => setShowEmbedForm(false)}
                  className="text-neutral-400 hover:text-white"
                >
                  ✕ Close
                </button>
              </div>
              <div className="w-full h-[550px] rounded-xl overflow-hidden bg-black">
                <iframe
                  src={MOVIE_CONFIG.tallyRsvpUrl}
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  marginHeight={0}
                  marginWidth={0}
                  title="RSVP for LoveIsColdMinus"
                  className="w-full h-full border-none"
                ></iframe>
              </div>
            </div>
          )}

        </div>
      </div>



      {/* ========================================================= */}
      {/* 3. PRODUCTION METADATA & BILLING BLOCK */}
      {/* ========================================================= */}
      <section className="border border-neutral-800 bg-neutral-950 rounded-2xl p-6 sm:p-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-800 pb-5">
          <div>
            <h2 className="clever-font text-2xl sm:text-3xl text-white">
              FILM PRODUCTION DOSSIER
            </h2>
            <p className="text-xs text-neutral-400">
              Nonchalant Pictures • Independent Film Registry
            </p>
          </div>
          <span className="text-xs bg-red-950/50 text-red-400 border border-red-800/80 px-3 py-1 rounded-full uppercase tracking-wider self-start sm:self-auto font-bold">
            No Rules Just Art
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
          <div>
            <span className="text-neutral-500 uppercase block">Production Studio</span>
            <span className="text-white font-bold mt-1 block">Nonchalant Pictures</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block">Project Type</span>
            <span className="text-white font-bold mt-1 block">Pilot Project #01</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block">Production City</span>
            <span className="text-white font-bold mt-1 block">Bengaluru, India</span>
          </div>
          <div>
            <span className="text-neutral-500 uppercase block">Post-Production</span>
            <span className="text-amber-400 font-bold mt-1 block">Cooked & Ready</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs pt-4 border-t border-neutral-900">
          <div>
            <span className="text-neutral-500 uppercase block">Premiere Screening</span>
            <span className="text-white font-bold mt-1 block">
              September 26, 2026 • 11:00 AM red carpet
            </span>
            <span className="text-neutral-400 block mt-0.5">
              Sabha BLR, Bengaluru (RSVP)
            </span>
          </div>

          <div>
            <span className="text-neutral-500 uppercase block">Letterboxd Entry</span>
            <a
              href={MOVIE_CONFIG.letterboxdUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 font-bold mt-1 hover:underline inline-flex items-center gap-1"
            >
              <span>boxd.it/YyDq</span>
              <span>↗</span>
            </a>
            <span className="text-neutral-400 block mt-0.5">
              Official listing for reviews and watchlist
            </span>
          </div>
        </div>

        {/* CAST & CREW SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-6 border-t border-neutral-900">
          {/* Cast */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-red-400 font-bold border-b border-red-900/30 pb-2">
              Cast
            </h3>
            <ul className="space-y-2">
              {MOVIE_CONFIG.cast.map((member, idx) => (
                <li key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-white font-medium">{member.name}</span>
                  <span className="text-neutral-500 italic">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Crew */}
          <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-red-400 font-bold border-b border-red-900/30 pb-2">
              Crew
            </h3>
            <ul className="space-y-2">
              {MOVIE_CONFIG.crew.map((member, idx) => (
                <li key={idx} className="flex justify-between items-center text-xs">
                  <span className="text-white font-medium">{member.name}</span>
                  <span className="text-neutral-500 italic">{member.role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Indie Film Billing Block */}
        <div className="pt-6 border-t border-neutral-900 text-center text-[10px] text-neutral-500 tracking-widest space-y-1">
          <div>A NONCHALANT PICTURES PILOT PROJECT • BENGALURU</div>
          <div>REAL ART ONLY • NO COMMERCIAL COMPROMISES • NO RULES JUST ART</div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. BOTTOM ACTION FOOTER */}
      {/* ========================================================= */}
      <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-neutral-900">
        <div>
          <div className="text-white font-bold text-base">
            Attend the Screening at Sabha BLR
          </div>
          <div className="text-xs text-neutral-400">
            September 26, 2026 • 11:00 AM red carpet • ₹99 / person • Prior RSVP
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={MOVIE_CONFIG.tallyRsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all shadow-lg font-mono"
          >
            RSVP (₹99) →
          </a>
          <Link
            href="/"
            className="text-neutral-400 hover:text-white text-xs underline"
          >
            Back to Home
          </Link>
        </div>
      </div>

    </article>
  );
}
