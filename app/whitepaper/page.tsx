"use client";

import Header from "@/components/header";
import Footer from "@/components/Footer";
import SharkBackground from "@/components/SharkBackground";
import React, { useEffect, useState } from "react";
import PageTransition from "@/components/PageTransition"; // Importando o componente de transição
import {
  CoinsIcon,
  LockIcon,
  RocketIcon,
  TrophyIcon,
  CalendarIcon,
  LineChartIcon,
  GlobeIcon,
  SparklesIcon,
  StarIcon,
  MessageCircleIcon,
  GamepadIcon,
  LayoutGridIcon,
  Coins,
  TrendingUpIcon,
  PuzzleIcon,
  BookOpenIcon,
  MailIcon,
  TwitterIcon,
  Disc2Icon,
  LinkIcon,
} from "lucide-react";
import { GlassCard, SectionTitle, FeatureCard, WideFeatureCard, GlassInfoBox } from "@/components/glass-cards";
import styles from "@/components/PageTransition.module.css";;

export default function Whitepaper() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    // Trigger animation after component mounts
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen w-full max-w-7xl mx-auto px-3 sm:px-4 relative">
    <Header />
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
    
      <PageTransition type="slide">
        <div className="relative w-full py-20">
          <div className="container mx-auto px-4 max-w-5xl">
            {/* Enhanced Title section */}
            <div className="text-center mb-16 relative">
              <div className="inline-block mb-3">
                <div className="bg-gradient-to-r from-[#004DF4]/20 to-[#26DDFF]/20 rounded-full px-6 py-2 border border-[#26DDFF]/20 backdrop-blur-sm">
                  <p className="text-[#26DDFF] font-semibold tracking-wider text-sm">
                    OFFICIAL DOCUMENT
                  </p>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                LoanShark – Official{" "}
                <span className="text-[#26DDFF]">Whitepaper</span>
              </h1>
              <div className="w-24 h-1 bg-gradient-to-r from-[#00C3FD] to-[#0194FE] mx-auto mb-8"></div>
              <div className="max-w-2xl mx-auto">
                <p className="text-white/80 text-lg">
                  A deep dive into the mechanics, tokenomics, and vision behind
                  the underwater criminal underworld of LoanShark GameFi.
                </p>
              </div>
            </div>

            {/* Overview section */}
            <GlassCard>
              <SectionTitle icon={<SparklesIcon className="w-5 h-5 text-white" />} title="Overview" />
              <div className="text-white/80 space-y-4">
                <p>
                  LoanShark is an innovative Web3 game that merges engaging
                  gameplay with a real crypto-powered economy. The native token,
                  $SHARK, is used as the in-game currency for purchases,
                  upgrades, access to exclusive events, and reward systems.
                </p>
                <p>
                  Our mission is to build a sustainable ecosystem, deliver real
                  value to both players and investors, and reach a market cap
                  exceeding $100,000,000 through progressive adoption and real
                  utility.
                </p>
              </div>
            </GlassCard>

            {/* Inside the Game */}
            <GlassCard className="overflow-hidden">
              <div className="absolute -left-40 -bottom-40 w-80 h-80 bg-gradient-to-br from-[#0194FE]/20 to-transparent rounded-full blur-[100px] -z-0 opacity-60"></div>
              
              <SectionTitle icon={<GamepadIcon className="w-5 h-5 text-white" />} title="Inside The Game" />

              <div className="text-white/80 space-y-4 mb-6">
                <p>
                  LoanShark is set in the depths of a criminal underwater world
                  where suits, flips, and debts rule the economy. You take
                  control of a shark boss and dive into an arena where every
                  move can make you—or break you.
                </p>
                <p>
                  Challenge other sharks in coinflip duels, lend $SHARK to
                  risk-taking borrowers, collect on debts (with or without
                  force), fight for massive jackpots, and evolve your character
                  through NFTs that unlock unique power-ups. All powered by a
                  game economy that runs on $SHARK.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <FeatureCard 
                  icon={<Coins />} 
                  title="Coinflip PvP" 
                  description="High-stakes duels with instant rewards. Challenge other players and flip your way to fortune or failure." 
                />
                
                <FeatureCard 
                  icon={<TrendingUpIcon />} 
                  title="Lending System" 
                  description="Loan your $SHARK with variable interest rates and outcomes. High risk, high reward lending opportunities." 
                />
                
                <FeatureCard 
                  icon={<TrophyIcon />} 
                  title="Jackpots & Tournaments" 
                  description="Daily jackpots and weekly tournaments with massive prize pools for the most skilled sharks." 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <WideFeatureCard 
                  icon={<LayoutGridIcon />} 
                  title="NFT Marketplace" 
                  description="Character NFTs with unique skills, cosmetics, and upgrades that enhance your gameplay and earning potential." 
                />
                
                <WideFeatureCard 
                  icon={<PuzzleIcon />} 
                  title="Mystery Events" 
                  description="Rankings, mission-based gameplay and unexpected events that keep the criminal underworld fresh and exciting." 
                />
              </div>

              <div className="mt-8 p-6 bg-[rgba(16,38,68,0.5)] backdrop-blur-lg rounded-xl border border-[#0194FE]/20 relative overflow-hidden">
                <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-[#0194FE]/20 rounded-full blur-[60px]"></div>
                <p className="text-white/90 italic relative z-10">
                  &ldquo;With a gritty mafia-comic aesthetic and immersive gameplay
                  loop, LoanShark isn&lsquo;t just a game — it&lsquo;s a digital underworld.
                  Every flip could change your empire.&ldquo;
                </p>
              </div>
            </GlassCard>

            {/* Token Details section */}
            <GlassCard>
              <SectionTitle icon={<GlobeIcon className="w-5 h-5 text-white" />} title="Token Details" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">Name</div>
                  <div className="text-white font-medium">LoanShark Token</div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">Ticker</div>
                  <div className="text-white font-medium">$SHARK</div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">Blockchain</div>
                  <div className="text-white font-medium">Solana</div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">
                    Total Supply
                  </div>
                  <div className="text-white font-medium">
                    1,000,000,000 tokens
                  </div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">Decimals</div>
                  <div className="text-white font-medium">6 (SPL standard)</div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <div className="text-[#26DDFF] text-sm mb-1">Standard</div>
                  <div className="text-white font-medium">
                    SPL Token (Solana)
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Tokenomics section */}
            <GlassCard>
              <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-gradient-to-br from-[#0194FE]/10 to-transparent rounded-full blur-[80px] -z-0"></div>
              
              <SectionTitle icon={<CoinsIcon className="w-5 h-5 text-white" />} title="Tokenomics" />

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Category
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        %
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Amount
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Unlock / Vesting
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Presale
                      </td>
                      <td className="px-4 py-4 text-sm text-white">20%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        200,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        150M sold (100% unlocked at TGE), 50M reserved
                      </td>
                    </tr>
                    <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Exchange Listings
                      </td>
                      <td className="px-4 py-4 text-sm text-white">40%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        400,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        DEX (25%), CEX (15%) for future listings
                      </td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Rewards
                      </td>
                      <td className="px-4 py-4 text-sm text-white">15%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        150,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Gradual in-game distribution (over 24+ months)
                      </td>
                    </tr>
                    <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Marketing
                      </td>
                      <td className="px-4 py-4 text-sm text-white">10%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        100,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        10% at TGE, 90% over 6-12 months
                      </td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Development
                      </td>
                      <td className="px-4 py-4 text-sm text-white">5%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        50,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        3-month cliff + 12-month linear vesting
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Burn
                      </td>
                      <td className="px-4 py-4 text-sm text-white">10%</td>
                      <td className="px-4 py-4 text-sm text-white">
                        100,000,000
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Gradual burning mechanism
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <GlassInfoBox>
                <p className="text-white/90 text-sm">
                  <span className="text-[#26DDFF] font-semibold">Note:</span>{" "}
                  Token distribution is designed to provide sufficient liquidity
                  while ensuring long-term project sustainability and controlled
                  token circulation.
                </p>
              </GlassInfoBox>
            </GlassCard>

            {/* Presale Structure section */}
            <GlassCard>
              <SectionTitle icon={<RocketIcon className="w-5 h-5 text-white" />} title="Presale Structure" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Phase 1 */}
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-5 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 group/card relative overflow-hidden">
                  {/* Blue gradient ball removed */}
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-[#004DF4]/20 text-[#26DDFF] rounded-full text-xs font-medium">
                      Phase 1
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4">
                    Early Access
                  </h3>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Tokens:</span>{" "}
                        50,000,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Price:</span>{" "}
                        $0.020
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Cap:</span>{" "}
                        $1,000,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Access:</span>{" "}
                        Whitelisted wallets only
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Phase 2 */}
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-5 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 group/card relative overflow-hidden">
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-[#004DF4]/20 text-[#26DDFF] rounded-full text-xs font-medium">
                      Phase 2
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4">
                    Public Round
                  </h3>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Tokens:</span>{" "}
                        50,000,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Price:</span>{" "}
                        $0.035
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Cap:</span>{" "}
                        $1,750,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Access:</span>{" "}
                        Invited users + Holders
                      </span>
                    </li>
                  </ul>
                </div>

                {/* Phase 3 */}
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-5 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 group/card relative overflow-hidden">
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-[#004DF4]/20 text-[#26DDFF] rounded-full text-xs font-medium">
                      Phase 3
                    </span>
                  </div>
                  <h3 className="text-white font-bold text-xl mb-4">
                    Last Chance
                  </h3>
                  <ul className="space-y-2 text-white/80 text-sm">
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Tokens:</span>{" "}
                        50,000,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Price:</span>{" "}
                        $0.045
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Cap:</span>{" "}
                        $2,250,000
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2">•</span>
                      <span>
                        <span className="font-medium text-white">Access:</span>{" "}
                        Open to the public (with per-wallet limit)
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-5 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                    <p className="text-white text-lg font-semibold mb-1">
                      Total Presale
                    </p>
                    <p className="text-[#26DDFF]">
                      $5,000,000 raised | 150M tokens sold
                    </p>
                  </div>
                  <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-5 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                    <p className="text-white text-lg font-semibold mb-1">
                      Listing Price
                    </p>
                    <p className="text-[#26DDFF]">$0.050</p>
                  </div>
                </div>

                <div className="mt-6 bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-5 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300">
                  <p className="text-white text-lg font-semibold mb-2">
                    Post-Presale Listings
                  </p>
                  <p className="text-white/80 mb-3">
                    Following the successful conclusion of the presale, $SHARK will be listed on:
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2 mt-1">•</span>
                      <span className="text-white/80">
                        <span className="font-medium text-white">CoinGecko & CoinMarketCap</span> - Made possible by establishing the liquidity pool, which is a key requirement for these listings
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-[#26DDFF] mr-2 mt-1">•</span>
                      <span className="text-white/80">
                        <span className="font-medium text-white">Major DEXs</span> - To ensure trading accessibility and market exposure
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </GlassCard>

            {/* Anti-Dump Mechanisms */}
            <GlassCard>
              <SectionTitle icon={<LockIcon className="w-5 h-5 text-white" />} title="Anti-Dump Mechanisms" />

              <ul className="space-y-4">
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Limited liquidity at TGE to control circulation
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    15% sell tax during the first 48h post-listing
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Tokens become usable in-game before tradable (strategic
                    delay)
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Staking program with high APR during initial weeks
                  </span>
                </li>
              </ul>
            </GlassCard>

            {/* Holder Incentives */}
            <GlassCard>
              <SectionTitle icon={<StarIcon className="w-5 h-5 text-white" />} title="Holder Incentives" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <GamepadIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <span className="text-white/80">
                    Early access to the game
                  </span>
                </div>
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <LayoutGridIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <span className="text-white/80">
                    Exclusive NFTs for early holders
                  </span>
                </div>
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <TrophyIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <span className="text-white/80">
                    Holder leaderboard with monthly rewards
                  </span>
                </div>
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <PuzzleIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <span className="text-white/80">
                    In-game skins & special events for token holders
                  </span>
                </div>
              </div>
            </GlassCard>

            {/* Long-Term Vision */}
            <GlassCard>
              <SectionTitle icon={<LineChartIcon className="w-5 h-5 text-white" />} title="Long-Term Vision" />

              <ul className="space-y-4">
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Target market cap: $100M+
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Focus on massive adoption through engaging gameplay
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Strategic partnerships with influencers and Web3 projects
                  </span>
                </li>
                <li className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg p-4 rounded-xl border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex">
                  <span className="text-[#26DDFF] text-lg mr-3">•</span>
                  <span className="text-white/80">
                    Circular economy design: spend, earn, reinvest
                  </span>
                </li>
              </ul>
            </GlassCard>

            {/* Roadmap */}
            <GlassCard>
              <SectionTitle icon={<CalendarIcon className="w-5 h-5 text-white" />} title="Roadmap" />

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Quarter
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Title
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Milestones
                      </th>
                      <th className="px-4 py-3 text-left text-sm font-medium text-white/80">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-[#26DDFF]">
                        2024 Q2
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Project Inception
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Team formation, Initial concept development, Market research and analysis, Whitepaper draft
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-[#26DDFF]/20 text-[#26DDFF]">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                      <td className="px-4 py-4 text-sm font-medium text-[#26DDFF]">
                        2024 Q3
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Foundation Building
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Tokenomics finalization, Smart contract development, Security audit preparation, Community building initiation
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-[#26DDFF]/20 text-[#26DDFF]">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-[#26DDFF]">
                        Q1
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Pre-Launch Phase
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Website launch, Whitepaper publication, Community expansion, Strategic partnerships
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-[#26DDFF]/20 text-[#26DDFF]">
                          Completed
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                      <td className="px-4 py-4 text-sm font-medium text-[#00C3FD]">
                        Q2
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Token Presale
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Presale launch, Marketing campaign, Exchange listing preparations, Development of core platform features
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-[#004DF4]/30 text-[#00C3FD] animate-pulse">
                          In Progress
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        Q3
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Platform Launch
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Token generation event, DEX listing, Platform beta release, Staking program launch
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-white/10 text-white/60">
                          Upcoming
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        2026 Q1
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Ecosystem Expansion
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        Mobile app release, Major CEX listings, Cross-chain integration, Governance system implementation
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-white/10 text-white/60">
                          Upcoming
                        </span>
                      </td>
                    </tr>
                    <tr className="border-b border-white/5">
                      <td className="px-4 py-4 text-sm font-medium text-white">
                        2026 Q2
                      </td>
                      <td className="px-4 py-4 text-sm text-white font-medium">
                        Global Expansion
                      </td>
                      <td className="px-4 py-4 text-sm text-white/80">
                        International marketing campaigns, Additional language support, Enterprise partnerships, Advanced DeFi products
                      </td>
                      <td className="px-4 py-4 text-sm">
                        <span className="text-xs font-normal px-3 py-1 rounded-full bg-white/10 text-white/60">
                          Upcoming
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <GlassInfoBox>
                <div className="flex">
                  <BookOpenIcon className="w-5 h-5 text-[#26DDFF] mr-2 flex-shrink-0 mt-1" />
                  <p className="text-white/90 text-sm">
                    <span className="text-[#26DDFF] font-semibold">
                      Development Note:
                    </span>{" "}
                    This roadmap is subject to adjustments based on market
                    conditions and community feedback. We prioritize sustainable
                    growth over rushed delivery.
                  </p>
                </div>
              </GlassInfoBox>
            </GlassCard>

            {/* Contact section */}
            <GlassCard className="mb-0">
              <SectionTitle icon={<MessageCircleIcon className="w-5 h-5 text-white" />} title="Contact" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <LinkIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Website</p>
                    <p className="text-white">www.lshark.net</p>
                  </div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <TwitterIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Twitter</p>
                    <p className="text-white">@loansharksol</p>
                  </div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <Disc2Icon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Discord</p>
                    <p className="text-white">discord.gg/lshark</p>
                  </div>
                </div>
                <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 border border-white/5 hover:border-[#26DDFF]/30 transition-all duration-300 flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 flex-shrink-0">
                    <MailIcon className="w-4 h-4 text-[#26DDFF]" />
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Email</p>
                    <p className="text-white">support@lshark.net</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-5 bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-xl border border-[#0194FE]/20 text-center">
                <p className="text-white/80 mb-2">
                  Join the LoanShark community today
                </p>
                <p className="text-[#26DDFF] font-medium">
                  Become part of the underwater financial empire
                </p>
              </div>
            </GlassCard>
          </div>
        </div>
      </PageTransition>

      <Footer />
    </div>
  );
}