import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Vision & Manifesto | Nonchalant Pictures",
  description:
    "Nonchalant Pictures - To provide real art. No rules just art. Independent cinema collective based in Bengaluru.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-red-600 selection:text-white font-mono">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full text-left space-y-14">
        
        {/* Header */}
        <div className="space-y-4">
          <div className="relative w-48 h-12 mb-2">
            <Image
              src="/title_NCP.png"
              alt="Nonchalant Pictures"
              fill
              className="object-contain"
            />
          </div>

          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3.5 py-1 rounded-full border border-red-900/50 font-bold">
            THE MANIFESTO
          </div>

          <h1 className="clever-font text-4xl sm:text-6xl text-white tracking-wide leading-tight">
            NO RULES JUST ART
          </h1>

          <p className="text-base sm:text-xl text-neutral-300 leading-relaxed font-sans max-w-2xl">
            Nonchalant Pictures was forged with a single conviction: <strong>to provide real art</strong>. We reject the formulas, the algorithmic safety nets, and the commercial compromises that have turned cinema into background noise.
          </p>
        </div>

        {/* The Core Vision Grid */}
        <div className="space-y-6">
          <h2 className="clever-font text-2xl sm:text-3xl text-white border-b border-neutral-800 pb-3">
            WHY WE EXIST
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl space-y-3">
              <span className="text-red-400 font-bold text-xs uppercase tracking-wider block">
                Pillar 01
              </span>
              <h3 className="clever-font text-xl sm:text-2xl text-white">
                Real Art, Unfiltered
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                Mainstream entertainment has traded audacity for reassurance. We create work designed to provoke, question, and linger long after the projector turns off. We prioritize honesty over commercial agreeableness.
              </p>
            </div>

            <div className="border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl space-y-3">
              <span className="text-red-400 font-bold text-xs uppercase tracking-wider block">
                Pillar 02
              </span>
              <h3 className="clever-font text-xl sm:text-2xl text-white">
                Total Directorial Freedom
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                No studio focus groups dictating dialogue. No corporate executives softening rough edges. The story is told in the language it demands, without moralizing or sanitized conclusions.
              </p>
            </div>

            <div className="border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl space-y-3">
              <span className="text-red-400 font-bold text-xs uppercase tracking-wider block">
                Pillar 03
              </span>
              <h3 className="clever-font text-xl sm:text-2xl text-white">
                Cinema of Domestic Fracture
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                Our narratives deconstruct the quiet crises of modern relationships, personal politics, and unexamined social contracts—starting right from the living room.
              </p>
            </div>

            <div className="border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl space-y-3">
              <span className="text-red-400 font-bold text-xs uppercase tracking-wider block">
                Pillar 04
              </span>
              <h3 className="clever-font text-xl sm:text-2xl text-white">
                Independent from Bengaluru
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-sans">
                Born in Bengaluru, Nonchalant Pictures draws from the electric friction of contemporary Indian urban life, while maintaining an uncompromising, international cinematic aesthetic.
              </p>
            </div>
          </div>
        </div>

        {/* Current Pilot Section */}
        <div className="border-2 border-neutral-800 bg-gradient-to-br from-neutral-950 via-black to-[#0d0707] p-8 rounded-3xl space-y-4">
          <span className="text-xs uppercase tracking-widest text-neutral-400 block">
            DEBUT PRODUCTION
          </span>
          <h2 className="clever-font text-3xl sm:text-4xl text-white">
            PILOT PROJECT: LOVEISCOLDMINUS
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed font-sans max-w-2xl">
            Currently cooking in post-production. A claustrophobic domestic study of two lovers torn apart by ideological differences when an abused sister enters their household.
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs">
            <Link
              href="/movie/loveiscoldminus"
              className="bg-white hover:bg-neutral-200 text-black font-bold py-3 px-6 rounded-xl uppercase tracking-wider transition-all"
            >
              View Film Details →
            </Link>
            <Link
              href="/rsvp"
              className="bg-red-600 hover:bg-red-500 text-white font-bold py-3 px-6 rounded-xl uppercase tracking-wider transition-all"
            >
              Screening RSVP (Sept 26 @ Sabha BLR)
            </Link>
          </div>
        </div>

        {/* Final Quote */}
        <div className="p-6 border-l-2 border-red-500 bg-neutral-950/80 rounded-r-xl">
          <p className="text-sm sm:text-base text-neutral-200 italic font-sans leading-relaxed">
            "Art that obeys rules is mere compliance. We make films because we have to see the truth on screen. Real art. No rules."
          </p>
          <span className="text-xs text-neutral-500 uppercase tracking-widest block font-bold mt-2">
            — Nonchalant Pictures
          </span>
        </div>

      </main>

      <Footer />
    </div>
  );
}
