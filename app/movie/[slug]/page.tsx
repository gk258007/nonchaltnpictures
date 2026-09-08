import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MovieDetailView from "@/components/MovieDetailView";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const title =
    resolvedParams.slug === "loveiscoldminus" || resolvedParams.slug === "love-is-cold-minus"
      ? "LoveIsColdMinus"
      : "LoveIsColdMinus | Nonchalant Pictures";

  return {
    title: `${title} | Nonchalant Pictures Pilot Project`,
    description:
      "A Nonchalant Pictures Pilot Project. Screening September 26, 2026, 11:00 AM red carpet at Sabha BLR. RSVP.",
  };
}

export default async function MovieSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;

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
