import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between font-mono">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <h1 className="clever-font text-4xl text-white">EVENT REGISTRATION CONFIRMATION</h1>
        <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
          Event entry passes and venue access instructions are delivered digitally via email upon completing your RSVP on Tally.
        </p>
        <Link href="/rsvp" className="inline-block bg-white text-black font-bold px-6 py-3 rounded-xl text-xs uppercase">
          Go to RSVP →
        </Link>
      </main>
      <Footer />
    </div>
  );
}
