"use client"

import React, { useState } from "react";
import PieChart from "./PieChart";
import { Copy, Flame, ChevronRight, VoteIcon, Wallet, Coins, ImageIcon, GamepadIcon, PercentIcon } from "lucide-react";

export default function Tokenomics() {
  // Toggle between distribution and utility views
  const [activeView, setActiveView] = useState<"distribution" | "utility">("distribution");

  // Define tokenomics data for the pie chart
  const tokenomicsData = [
    { id: "presale", label: "Presale", value: 150000000, color: "#00C3FD", description: "15% - Available during the presale phases" },
    { id: "reserve", label: "Reserve", value: 250000000, color: "#0194FE", description: "25% - Strategic reserve" },
    { id: "development", label: "Development", value: 200000000, color: "#26DDFF", description: "20% - Platform development and ecosystem growth" },
    { id: "exchange", label: "Exchange Listings", value: 200000000, color: "#004DF4", description: "20% - Exchange listings and liquidity" },
    { id: "marketing", label: "Marketing", value: 100000000, color: "#38B6FF", description: "10% - Marketing and partnerships" },
    { id: "rewards", label: "Rewards", value: 100000000, color: "#8F00FF", description: "10% - Community rewards and airdrops" },
  ];

  // Utility cards data
  const utilityCards = [
    {
      id: 1,
      title: "Staking Rewards",
      description: "Earn passive income by staking your $SHARK tokens",
      icon: <Coins className="w-6 h-6 text-[#26DDFF]" />,
    },
    {
      id: 2,
      title: "Governance",
      description: "Vote on important protocol decisions and proposals",
      icon: <VoteIcon className="w-6 h-6 text-[#26DDFF]" />,
    },
    {
      id: 3,
      title: "Platform Fees",
      description: "Reduced fees for $SHARK holders on all platform transactions",
      icon: <PercentIcon className="w-6 h-6 text-[#26DDFF]" />,
    },
    {
      id: 4,
      title: "NFT Access",
      description: "Exclusive access to limited edition NFTs and collections",
      icon: <ImageIcon className="w-6 h-6 text-[#26DDFF]" />,
    },
    {
      id: 5,
      title: "Game Rewards",
      description: "Earn additional rewards in the LoanShark gaming ecosystem",
      icon: <GamepadIcon className="w-6 h-6 text-[#26DDFF]" />,
    },
    {
      id: 6,
      title: "Liquidity Mining",
      description: "Provide liquidity and earn additional token rewards",
      icon: <Wallet className="w-6 h-6 text-[#26DDFF]" />,
    },
  ];

  // Deflationary mechanisms data
  const deflationaryMechanisms = [
    {
      title: "Token Burning",
      description: "5% of all transaction fees are automatically burned, reducing the total supply over time and increasing scarcity."
    },
    {
      title: "Buyback Program",
      description: "10% of platform revenue is used to buy back and burn tokens from the open market on a quarterly basis."
    },
    {
      title: "Staking Incentives",
      description: "Staked tokens are locked and removed from circulation, reducing selling pressure and available supply."
    },
    {
      title: "Governance Voting",
      description: "Tokens used for governance voting are locked for the duration of the proposal, temporarily reducing circulating supply."
    }
  ];

  return (
    <section className="relative w-full py-20">
      {/* Background glow effects */}
      <div 
        className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15"
        style={{
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(150px)",
        }}
      />
      <div 
        className="fixed right-[-500px] top-[30%] transform -translate-y-1/2 z-[-1] opacity-20"
        style={{
          width: "1000px",
          height: "700px",
          background: "radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase">Tokenomics</h2>
          <p className="text-white/70 max-w-3xl mx-auto">
            The $SHARK token has been designed with a balanced distribution to ensure long-term sustainability and growth.
          </p>
        </div>

        {/* View selector */}
        <div className="flex justify-center mb-12">
          <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-full p-1 inline-flex">
            <button 
              onClick={() => setActiveView("distribution")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeView === "distribution" ? "bg-gradient-to-r from-[#00C3FD] to-[#0194FE] text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Token Distribution
            </button>
            <button 
              onClick={() => setActiveView("utility")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeView === "utility" ? "bg-gradient-to-r from-[#00C3FD] to-[#0194FE] text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Token Utility
            </button>
          </div>
        </div>

        {/* Token Distribution View */}
        {activeView === "distribution" && (
          <div className="space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left side - Just the Pie Chart centered vertically */}
              <div className="flex flex-col items-center justify-center">
                <PieChart 
                  data={tokenomicsData} 
                  size={400} 
                  innerRadius={80}
                  showTotal={true}
                  showLabels={true}
                  showLegend={false}
                />
              </div>

              {/* Right side - Distribution details */}
              <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-6 border border-white/5">
                <h3 className="text-xl font-bold text-white mb-6">Token Distribution</h3>
                <div className="space-y-4">
                  {tokenomicsData.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-lg p-4 border border-white/5 transition-all hover:border-[#0194FE]/30"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-sm mr-3" style={{ backgroundColor: item.color }} />
                          <span className="text-white font-medium">{item.label}</span>
                        </div>
                        <span className="text-[#26DDFF] font-bold">
                          {Math.round((item.value / 1000000000) * 100)}%
                        </span>
                      </div>
                      <div className="mt-2">
                        <div className="text-white/70 text-sm">{item.description}</div>
                        <div className="text-white text-sm mt-1">{(item.value / 1000000).toLocaleString()} Million $SHARK</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Total Supply, Deflationary and Governance in one row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Left side - Total Supply */}
              <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-6 border border-white/5">
                <h4 className="text-lg font-bold text-white mb-4">Total Supply</h4>
                <div className="text-[#26DDFF] text-2xl font-bold mb-1">1,000,000,000 $SHARK</div>
                <div className="text-white/60 text-sm mb-4">One billion tokens</div>
                
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h4 className="text-lg font-bold text-white mb-2">Initial Market Cap</h4>
                  <div className="text-[#26DDFF] text-2xl font-bold mb-1">$10,000,000</div>
                  <div className="text-white/60 text-sm">At listing price</div>
                </div>
                
                <div className="mt-6 pt-6 border-t border-white/10">
                  <h4 className="text-lg font-bold text-white mb-2">Token Contract</h4>
                  <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-lg p-3 flex items-center justify-between">
                    <div className="text-white/80 text-sm truncate pr-2">
                      0x1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t
                    </div>
                    <button className="text-[#26DDFF] hover:text-white transition-colors">
                      <Copy className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right side - Deflationary and Governance */}
              <div className="grid grid-cols-1 gap-6">
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-6 border border-white/5">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-4">
                      <Flame className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Deflationary Mechanism</h4>
                  </div>
                  <p className="text-white/70">
                    Automatic burn mechanism reduces total supply over time, increasing token value.
                  </p>
                </div>

                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-6 border border-white/5">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-4">
                      <VoteIcon className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Governance</h4>
                  </div>
                  <p className="text-white/70">
                    Token holders can vote on key protocol decisions and future development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Token Utility View */}
        {activeView === "utility" && (
          <div className="space-y-16">
            {/* Utility cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {utilityCards.map((card) => (
                <div 
                  key={card.id} 
                  className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-6 border border-white/5 transition-all hover:border-[#0194FE]/30"
                >
                  <div className="flex items-start">
                    <div className="w-12 h-12 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-4 flex-shrink-0">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white mb-2">{card.title}</h4>
                      <p className="text-white/70 text-sm">{card.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Deflationary Mechanisms */}
            <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-8 border border-white/5">
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-4">
                  <Flame className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Deflationary Mechanisms</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {deflationaryMechanisms.map((mechanism, index) => (
                  <div 
                    key={index}
                    className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-5 border border-white/5"
                  >
                    <div className="flex items-center mb-3">
                      <ChevronRight className="h-5 w-5 text-[#26DDFF] mr-2" />
                      <h4 className="text-white font-semibold">{mechanism.title}</h4>
                    </div>
                    <p className="text-white/70 text-sm">
                      {mechanism.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}