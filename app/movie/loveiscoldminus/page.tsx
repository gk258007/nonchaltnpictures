import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MovieDetailView from "@/components/MovieDetailView";

export const metadata = {
  title: "LoveIsColdMinus | Nonchalant Pictures Pilot Project",
  description:
    "LoveIsColdMinus - A Nonchalant Pictures Pilot Project. Screening September 26, 2026, 11:00 AM red carpet at Sabha BLR, Bengaluru. RSVP.",
  openGraph: {
    title: "LoveIsColdMinus - Nonchalant Pictures",
    description:
      "A long-term couple’s cohabitation is violently disrupted when they discover their love is fatally undermined by irreconcilable ideological differences. Screening Sept 26, 2026 at Sabha BLR.",
    url: "https://nonchalantpictures.com/movie/loveiscoldminus",
    siteName: "Nonchalant Pictures",
    type: "video.movie",
  },
};

export default function LoveIsColdMinusPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col justify-between selection:bg-red-600 selection:text-white">
      <Navbar />
      <main className="flex-grow flex flex-col items-center">
        <MovieDetailView />
      </main>
      <Footer />
    </div>
  );
}
