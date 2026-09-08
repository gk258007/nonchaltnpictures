import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between font-mono">
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-16 text-center space-y-6">
        <h1 className="clever-font text-4xl text-white">SCREENING ADMISSION POLICY</h1>
        <p className="text-sm text-neutral-400 max-w-lg mx-auto leading-relaxed">
          Community screenings by Nonchalant Pictures (including the LoveIsColdMinus premiere at Sabha BLR) are free with RSVP. We do not sell commercial tickets or collect paid session fees.
        </p>
        <Link href="/rsvp" className="inline-block bg-white text-black font-bold px-6 py-3 rounded-xl text-xs uppercase">
          RSVP for Screening →
        </Link>
      </main>
      <Footer />
    </div>
  );
}
