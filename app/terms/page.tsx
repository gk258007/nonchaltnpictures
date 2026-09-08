import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions | Nonchalant Pictures",
  description: "Terms and conditions for Nonchalant Pictures website and screenings.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between font-mono">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full text-left space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3 py-1 rounded border border-red-900/50">
            Legal
          </span>
          <h1 className="clever-font text-4xl text-white mt-4 tracking-wide">
            TERMS &amp; CONDITIONS
          </h1>
          <p className="text-neutral-400 text-xs mt-1">
            Last Updated: 2026 • Nonchalant Pictures
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-neutral-300 leading-relaxed border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl">
          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">1. The Collective &amp; Intellectual Property</h2>
            <p>
              Nonchalant Pictures is an independent cinema production and creative collective based in Bengaluru, India. All materials, including films, screenplays, concept art, graphics, logs, and promotional media, are the exclusive intellectual property of Nonchalant Pictures.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">2. Screenings &amp; Community Previews</h2>
            <p>
              Screenings of pilot projects, including <em>LoveIsColdMinus</em> at Sabha BLR, are private artistic presentations. Entry is governed by pre-registration via RSVP on our official forms (e.g. Tally.so). Admission is subject to venue capacity and house guidelines.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">3. Code of Conduct</h2>
            <p>
              We cultivate a respectful space for cinema appreciation and honest critical discourse. Disruptive behavior during screenings or open discussions may result in exclusion from the event.
            </p>
          </section>
        </div>

        <div className="text-center pt-4">
          <Link href="/" className="text-neutral-400 hover:text-white text-xs underline">
            ← Back to Nonchalant Pictures Home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
