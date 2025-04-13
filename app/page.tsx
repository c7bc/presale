"use client";

import React, { useEffect, useState } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import AboutUs from "@/components/AboutUs";
import TokenPresale from "@/components/TokenPresale";
import TokenCTA from "@/components/TokenCTA";
import Tokenomics from "@/components/Tokenomics";
import VestingInfo from "@/components/VestingInfo";
import InvestorBenefits from "@/components/InvestorBenefits";
import Showcase from "@/components/Showcase";
import Roadmap from "@/components/Roadmap";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SharkBackground from "@/components/SharkBackground";
import dynamic from "next/dynamic";
import { usePresaleData } from "@/hooks/usePresaleData";

// Import wallet providers (without SSR)
const WalletProvider = dynamic(
  () => import("@/components/wallet-provider").then((mod) => mod.WalletProvider),
  {
    ssr: false,
  }
);

export default function Home() {
  const { presaleData, isLoading, error } = usePresaleData();
  const [userTokens, setUserTokens] = useState(0);

  // Fetch user tokens from localStorage or API on client-side
  useEffect(() => {
    const fetchUserTokens = async () => {
      // Try to get from localStorage first
      const storedTokens = localStorage.getItem('userTokens');
      
      if (storedTokens) {
        setUserTokens(Number(storedTokens));
      } else {
        // If we have authentication, we could fetch from API
        // If the user has connected wallet, we could fetch their token balance
        try {
          // For demo purposes, setting a random number
          // In production, you would fetch this from your API
          const randomTokens = Math.floor(Math.random() * 100000) + 5000;
          setUserTokens(randomTokens);
          localStorage.setItem('userTokens', randomTokens.toString());
        } catch (error) {
          console.error("Error fetching user tokens:", error);
        }
      }
    };

    fetchUserTokens();
  }, []);

  // Handle error state (optional)
  if (error) {
    console.error("Error fetching presale data:", error);
  }

  return (
    <WalletProvider>
      <div className="min-h-screen w-full max-w-7xl mx-auto px-3 sm:px-4 relative">
        {/* First blur effect */}
        <div className="absolute w-[593px] h-[652px] left-[-700px] top-[-400px] blur-[100px] rotate-[6.58deg] bg-gradient-to-br from-[#0194FE] to-transparent opacity-40"></div>

        {/* SVG-like light effect */}
        <div
          className="fixed w-screen h-screen left-1/2 top-0 -translate-x-1/2 overflow-hidden opacity-90 pointer-events-none"
          style={{
            background:
              "linear-gradient(120deg, rgba(0,3,9,0.6) 17.5%, rgba(1,43,90,0.85) 48.5%, rgba(1,148,254,0.6) 72%, rgba(4,34,107,0.3) 83.3%)",
            maskImage:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
          }}
        ></div>

        {/* Add SharkBackground component with z-index to position it behind content */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <SharkBackground />
        </div>

        <Header />
        <Hero presaleData={presaleData} />
        <AboutUs userTokens={userTokens} />
        <TokenPresale presaleData={presaleData} />
        <TokenCTA presaleData={presaleData} />
        <Tokenomics />
        <VestingInfo />
        <InvestorBenefits />
        <Showcase />
        <Roadmap />
        <FAQ />
        <Footer />
      </div>
    </WalletProvider>
  );
}