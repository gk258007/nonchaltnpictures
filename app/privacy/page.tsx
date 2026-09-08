import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | Nonchalant Pictures",
  description: "Privacy policy for Nonchalant Pictures website visitors and screening RSVPs.",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between font-mono">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16 w-full text-left space-y-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-red-400 bg-red-950/60 px-3 py-1 rounded border border-red-900/50">
            Privacy
          </span>
          <h1 className="clever-font text-4xl text-white mt-4 tracking-wide">
            PRIVACY POLICY
          </h1>
          <p className="text-neutral-400 text-xs mt-1">
            Last Updated: 2026 • Nonchalant Pictures
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-neutral-300 leading-relaxed border border-neutral-800 bg-neutral-950 p-6 sm:p-8 rounded-2xl">
          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">1. Data Collection</h2>
            <p>
              When you RSVP for a screening (such as <em>LoveIsColdMinus</em> at Sabha BLR) via our third-party form provider (Tally.so), we collect necessary contact information (name, email, phone) solely to communicate venue access details, schedule changes, and event notices.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">2. No Commercial Selling of Data</h2>
            <p>
              Nonchalant Pictures does not sell, trade, or monetize attendee information to advertisers or external corporations. Your data is used exclusively for event logistics and collective communication.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-white text-base font-bold uppercase tracking-wider">3. Third-Party Services</h2>
            <p>
              Our website links to external platforms including Tally.so, Letterboxd, and Google Maps. Please review their respective privacy policies when interacting with those services.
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
