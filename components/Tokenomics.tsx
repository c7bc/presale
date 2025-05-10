"use client"

import React, { useState, useEffect } from "react";
import PieChart from "./PieChart";
import { Copy, Flame, ChevronRight, VoteIcon, Wallet, Coins, ImageIcon, GamepadIcon, PercentIcon, Check } from "lucide-react";

export default function Tokenomics() {
  // Toggle between distribution and utility views
  const [activeView, setActiveView] = useState<"distribution" | "utility">("distribution");
  const [isMobile, setIsMobile] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Check if the screen is mobile on component mount and window resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkMobile();
    
    // Add event listener
    window.addEventListener('resize', checkMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Define tokenomics data for the pie chart
  const tokenomicsData = [
    { id: "presale", label: "Presale", value: 200000000, color: "#00C3FD", description: "20% - Available during the presale phases" },
    { id: "exchange", label: "Exchange Listings", value: 400000000, color: "#004DF4", description: "40% - DEX (25%) and CEX (15%) listings" },
    { id: "rewards", label: "Rewards", value: 150000000, color: "#8F00FF", description: "15% - Gradual in-game distribution (over 24+ months)" },
    { id: "marketing", label: "Marketing", value: 100000000, color: "#38B6FF", description: "10% - Marketing and partnerships" },
    { id: "development", label: "Development", value: 50000000, color: "#26DDFF", description: "5% - Platform development and ecosystem growth" },
    { id: "burn", label: "Burn", value: 100000000, color: "#FF4D00", description: "10% - Gradual burning mechanism" },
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
    <section id="tokenomics-section" className="relative w-full py-10 md:py-20">
      {/* Background glow effects using classes instead of inline styles */}
      <div className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15 w-[700px] h-[700px] bg-left-glow rounded-full blur-[150px]" />
      <div className="fixed right-[-500px] top-[30%] transform -translate-y-1/2 z-[-1] opacity-20 w-[1000px] h-[700px] bg-right-glow rounded-full blur-[100px]" />

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 uppercase">Tokenomics</h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            The $SHARK token has been designed with a balanced distribution to ensure long-term sustainability and growth.
          </p>
        </div>

        {/* View selector */}
        <div className="flex justify-center mb-8 md:mb-12">
          <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-full p-1 inline-flex">
            <button 
              onClick={() => setActiveView("distribution")}
              className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                activeView === "distribution" ? "bg-gradient-to-r from-[#00C3FD] to-[#0194FE] text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Token Distribution
            </button>
            <button 
              onClick={() => setActiveView("utility")}
              className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium transition-all ${
                activeView === "utility" ? "bg-gradient-to-r from-[#00C3FD] to-[#0194FE] text-white" : "text-white/60 hover:text-white"
              }`}
            >
              Token Utility
            </button>
          </div>
        </div>

        {/* Token Distribution View */}
        {activeView === "distribution" && (
          <div className="space-y-8 md:space-y-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
              {/* Left side - Just the Pie Chart centered vertically - responsive size */}
              <div className="flex flex-col items-center justify-center">
                <PieChart 
                  data={tokenomicsData} 
                  size={isMobile ? 280 : 400} 
                  innerRadius={isMobile ? 80 : 80}
                  showTotal={true}
                  showLabels={!isMobile}
                  showLegend={false}
                />
              </div>

              {/* Right side - Distribution details */}
              <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-4 md:p-6 border border-white/5">
                <h3 className="text-xl font-bold text-white mb-4 md:mb-6">Token Distribution</h3>
                <div className="space-y-3 md:space-y-4 max-h-[400px] md:max-h-none overflow-y-auto pr-2">
                  {tokenomicsData.map((item) => (
                    <div 
                      key={item.id} 
                      className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-lg p-3 md:p-4 border border-white/5 transition-all hover:border-[#0194FE]/30"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <div className="w-3 h-3 rounded-sm mr-3 token-color-dot" style={{backgroundColor: item.color}} />
                          <span className="text-white font-medium text-sm md:text-base">{item.label}</span>
                        </div>
                        <span className="text-[#26DDFF] font-bold text-sm md:text-base">
                          {Math.round((item.value / 1000000000) * 100)}%
                        </span>
                      </div>
                      <div className="mt-2">
                        <div className="text-white/70 text-xs md:text-sm">{item.description}</div>
                        <div className="text-white text-xs md:text-sm mt-1">{(item.value / 1000000).toLocaleString()} Million $SHARK</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Total Supply, Deflationary and Governance in one row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10">
              {/* Left side - Total Supply */}
              <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-4 md:p-6 border border-white/5">
                <h4 className="text-lg font-bold text-white mb-3 md:mb-4">Total Supply</h4>
                <div className="text-[#26DDFF] text-xl md:text-2xl font-bold mb-1">1,000,000,000 $SHARK</div>
                <div className="text-white/60 text-xs md:text-sm mb-4">One billion tokens</div>
                
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/10">
                  <h4 className="text-lg font-bold text-white mb-2">Initial Market Cap</h4>
                  <div className="text-[#26DDFF] text-xl md:text-2xl font-bold mb-1">$10,000,000</div>
                  <div className="text-white/60 text-xs md:text-sm">At listing price</div>
                </div>
                
                <div className="mt-4 md:mt-6 pt-4 md:pt-6 border-t border-white/10">
  <h4 className="text-lg font-bold text-white mb-2">Token Contract</h4>
  <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-lg p-3 flex items-center justify-between">
    <div className="text-white/80 text-xs md:text-sm truncate pr-2">
      32JRgoUDeuTdpGkNTJ9hLYLDFALHjQeTpGLQ2oTFUKzm
    </div>
    <button 
      className="text-[#26DDFF] hover:text-white transition-colors"
      aria-label="Copy contract address"
      onClick={() => {
        navigator.clipboard.writeText("32JRgoUDeuTdpGkNTJ9hLYLDFALHjQeTpGLQ2oTFUKzm");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
      }}
    >
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </button>
  </div>
</div>
              </div>

              {/* Right side - Deflationary and Governance */}
              <div className="grid grid-cols-1 gap-4 md:gap-6">
                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-4 md:p-6 border border-white/5">
                  <div className="flex items-center mb-3 md:mb-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-3 md:mr-4">
                      <Flame className="h-4 w-4 md:h-5 md:w-5 text-white" />
                    </div>
                    <h4 className="text-base md:text-lg font-bold text-white">Deflationary Mechanism</h4>
                  </div>
                  <p className="text-white/70 text-xs md:text-sm">
                    Automatic burn mechanism reduces total supply over time, increasing token value.
                  </p>
                </div>

                <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-4 md:p-6 border border-white/5">
                  <div className="flex items-center mb-3 md:mb-4">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-3 md:mr-4">
                      <VoteIcon className="h-4 w-4 md:h-5 md:w-5 text-white" />
                    </div>
                    <h4 className="text-base md:text-lg font-bold text-white">Governance</h4>
                  </div>
                  <p className="text-white/70 text-xs md:text-sm">
                    Token holders can vote on key protocol decisions and future development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Token Utility View */}
        {activeView === "utility" && (
          <div className="space-y-8 md:space-y-16">
            {/* Utility cards grid - hide connector lines on mobile and improve layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {utilityCards.map((card) => (
                <div 
                  key={card.id} 
                  className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-4 md:p-6 border border-white/5 transition-all hover:border-[#0194FE]/30"
                >
                  <div className="flex items-start">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[rgba(0,77,244,0.2)] flex items-center justify-center mr-3 md:mr-4 flex-shrink-0">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-base md:text-lg font-bold text-white mb-1 md:mb-2">{card.title}</h4>
                      <p className="text-white/70 text-xs md:text-sm">{card.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Deflationary Mechanisms */}
            <div className="bg-[rgba(16,38,68,0.4)] backdrop-blur-lg rounded-3xl p-5 md:p-8 border border-white/5">
              <div className="flex items-center mb-4 md:mb-6">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-3 md:mr-4">
                  <Flame className="h-4 w-4 md:h-5 md:w-5 text-white" />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-white">Deflationary Mechanisms</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                {deflationaryMechanisms.map((mechanism, index) => (
                  <div 
                    key={index}
                    className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-xl p-4 md:p-5 border border-white/5"
                  >
                    <div className="flex items-center mb-2 md:mb-3">
                      <ChevronRight className="h-4 w-4 md:h-5 md:w-5 text-[#26DDFF] mr-2" />
                      <h4 className="text-white text-sm md:text-base font-semibold">{mechanism.title}</h4>
                    </div>
                    <p className="text-white/70 text-xs md:text-sm">
                      {mechanism.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add styles to replace inline styles */}
      <style jsx>{`
        .bg-left-glow {
          background: radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%);
        }
        
        .bg-right-glow {
          background: radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%);
        }
      `}</style>
    </section>
  );
}