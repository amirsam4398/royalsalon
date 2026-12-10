import RoyalCinematicHero from "@/components/RoyalCinematicHero";
import React from "react";
import TopRagSearchBar from "@/components/TopRagSearchBar";
import RoyalEcosystemPanel from "@/components/RoyalEcosystemPanel";

export default function HomePage() {
  return (
    <main
      dir="rtl"
      style={{
        maxWidth: "1180px",
        margin: "0 auto",
        padding: "16px 14px 48px",
        fontFamily: "tahoma, sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
      }}
    >
      <RoyalCinematicHero />
      <TopRagSearchBar />
      <RoyalEcosystemPanel />
    </main>
  );
}
