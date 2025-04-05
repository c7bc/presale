"use client";

import { useState } from "react";
import CTAButton from "./CTAButton";
import BorderedRectangleSVG from "./BorderedRectangleSVG";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import Image from "next/image";

export default function Showcase() {
  // Sample data for the Loan Sharks
  const sharks = [
    {
      id: 1,
      name: "Alpha Shark",
      rarity: "Legendary",
      abilities: ["Loan Liquidator", "Yield Booster", "Fee Reducer"],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: true,
    },
    {
      id: 2,
      name: "Hammerhead",
      rarity: "Epic",
      abilities: ["Debt Collector", "Staking Amplifier", "Market Analyzer"],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: true,
    },
    {
      id: 3,
      name: "Great White",
      rarity: "Epic",
      abilities: [
        "Liquidity Provider",
        "Governance Power",
        "Reward Multiplier",
      ],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: true,
    },
    {
      id: 4,
      name: "Tiger Shark",
      rarity: "Rare",
      abilities: ["Risk Assessor", "Collateral Optimizer", "Interest Reducer"],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: false,
    },
    {
      id: 5,
      name: "Blue Shark",
      rarity: "Rare",
      abilities: ["Loan Originator", "Yield Farmer", "Voting Power"],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: false,
    },
    {
      id: 6,
      name: "Mako",
      rarity: "Uncommon",
      abilities: ["Flash Loan Expert", "APY Booster", "Fee Discounter"],
      image: "/placeholder.svg?height=400&width=400",
      unlocked: false,
    },
  ];

  // Hover state for cards
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section className="relative w-full py-10 md:py-20">
      {/* Decorative banner - Currently commented out 
      <div className="relative w-full overflow-hidden py-4 mb-12 bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] border-t border-b border-white/10">
        <div className="flex">
          <div className="animate-marquee whitespace-nowrap">
            {Array(10).fill(0).map((_, i) => (
              <span key={i} className="mx-4 text-sm font-bold text-white border border-[#00C3FD]/30 bg-[#0194FE]/10 px-4 py-2 rounded-full">
                $SHARK NFTs
              </span>
            ))}
          </div>
          <div className="animate-marquee2 whitespace-nowrap">
            {Array(10).fill(0).map((_, i) => (
              <span key={i} className="mx-4 text-sm font-bold text-white border border-[#00C3FD]/30 bg-[#0194FE]/10 px-4 py-2 rounded-full">
                $SHARK NFTs
              </span>
            ))}
          </div>
        </div>
      </div> */}

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 uppercase">
            About <span className="text-[#26DDFF]">$SHARK</span> NFTs
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Secure your $SHARK NFTs today and position yourself at the forefront
            of the most thrilling DeFi gaming ecosystem on Solana. Early
            adopters always reap the greatest rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 mb-8 md:mb-12">
          {/* Left side - Smart contract info */}
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <div className="relative box-border w-full h-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8">
              <BorderedRectangleSVG
                className="absolute top-0 left-0 w-full h-full"
                padding={5}
                radius={25}
                strokeWidth={3}
                startColor="#004DF4"
                endColor="#26DDFF"
              />

              <div className="relative z-10 flex flex-col items-center h-full">
                <h3 className="text-xl md:text-2xl font-bold text-center text-white mb-1">
                  SMART CONTRACT #1
                </h3>
                <p className="text-center text-xs md:text-sm text-[#26DDFF] mb-4 md:mb-8">
                  from SolanaNetwork
                </p>

                {/* Circle with decorative elements */}
                <div className="relative my-4 md:my-8">
                  <DecorativeCircleSVG
                    circleSize={120}
                    svgScale={1.5}
                    topPosition="43%"
                    leftPosition="38%"
                    primaryStartColor="#004DF4"
                    primaryEndColor="#26DDFF"
                    secondaryStartColor="#26BAD8"
                    secondaryEndColor="#1C3D71"
                    circleStartColor="#11639D"
                    circleEndColor="rgba(255, 255, 255, 0)"
                  />
                </div>

                <p className="text-white/80 text-center mb-6 md:mb-12 text-xs md:text-sm flex-grow">
                  By joining now, you unlock exclusive earning potential with
                  unparalleled rewards designed to maximize your gains. The
                  earlier you enter, the greater your advantage.
                </p>

                <CTAButton text="BUY $SHARK" className="mx-auto mt-auto" />
              </div>
            </div>
          </div>

          {/* Right side - NFT grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sharks.map((shark, index) => (
                <div
                  key={shark.id}
                  className="relative will-change-transform"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{ contain: "layout paint" }}
                >
                  <div
                    className={`relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 overflow-hidden transition-transform duration-300 ${
                      hoveredCard === index
                        ? "transform scale-[1.03] shadow-[0_0_25px_rgba(38,221,255,0.15)]"
                        : ""
                    }`}
                  >
                    {/* Image with overlay */}
                    <div className="relative aspect-square overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,13,28,0.5)] to-[rgba(0,13,28,0.9)] z-10"></div>
                      {shark.unlocked ? (
                        <Image
                          src={shark.image}
                          alt={shark.name}
                          className={`w-full h-full object-cover transition-transform duration-500 ${
                            hoveredCard === index ? "scale-110" : ""
                          }`}
                          loading="lazy"
                          width={400}
                          height={400}
                        />
                      ) : (
                        <>
                          <Image
                            src={shark.image}
                            alt={shark.name}
                            className="w-full h-full object-cover filter blur-sm"
                            loading="lazy"
                            width={400}
                            height={400}
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-[rgba(0,13,28,0.7)] backdrop-blur-sm z-20">
                            <div className="text-center">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-8 w-8 md:h-12 md:w-12 mx-auto mb-2 md:mb-3 text-[#26DDFF]/70"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                              >
                                <rect
                                  x="3"
                                  y="11"
                                  width="18"
                                  height="11"
                                  rx="2"
                                  ry="2"
                                ></rect>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                              </svg>
                              <p className="text-[#26DDFF] text-sm md:text-base font-medium">
                                Locked
                              </p>
                              <p className="text-2xs md:text-xs text-white mt-1">
                                Available in presale phase 3
                              </p>
                            </div>
                          </div>
                        </>
                      )}

                      {/* Rarity Badge */}
                      <div className="absolute top-2 md:top-3 right-2 md:right-3 z-20">
                        <span
                          className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full text-2xs md:text-xs font-medium ${
                            shark.rarity === "Legendary"
                              ? "bg-[rgba(255,215,0,0.2)] text-yellow-400 border border-yellow-500/30"
                              : shark.rarity === "Epic"
                              ? "bg-[rgba(147,112,219,0.2)] text-purple-400 border border-purple-500/30"
                              : "bg-[rgba(38,221,255,0.2)] text-[#26DDFF] border border-[#26DDFF]/30"
                          }`}
                        >
                          {shark.rarity}
                        </span>
                      </div>

                      {/* Shark Name and Abilities */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 z-20">
                        <h3 className="text-base md:text-xl font-bold text-white">
                          {shark.name}
                        </h3>
                        <div className="flex flex-wrap gap-1 md:gap-2 mt-1 md:mt-2">
                          {shark.abilities.map((ability, index) => (
                            <span
                              key={index}
                              className="text-2xs md:text-xs px-1.5 md:px-2 py-0.5 md:py-1 bg-[rgba(38,221,255,0.1)] text-[#26DDFF] rounded-full border border-[#26DDFF]/20"
                            >
                              {ability}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* View Details Button */}
                    <div className="p-3 md:p-4 border-t border-white/10 bg-[rgba(0,13,28,0.3)]">
                      <button
                        disabled={!shark.unlocked}
                        className={`w-full py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium flex items-center justify-center transition-all duration-300 ${
                          shark.unlocked
                            ? "text-white bg-gradient-to-r from-[#00C3FD] to-[#0194FE] hover:shadow-[0_0_15px_rgba(38,221,255,0.3)]"
                            : "text-white/50 bg-gray-800/50 cursor-not-allowed"
                        }`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits section */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8 mb-8 md:mb-12">
          <div className="relative z-10">
            <h4 className="text-lg md:text-2xl font-bold mb-4 md:mb-8 text-center text-white">
              DON&apos;T WAIT -{" "}
              <span className="text-[#26DDFF]">
                SECURE YOUR $SHARK NFTs NOW
              </span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Enhanced Yields
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  Each Shark NFT boosts your staking rewards by 5-25% depending
                  on its rarity level.
                </p>
              </div>
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Exclusive Access
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  Gain early access to new platform features and special lending
                  pools with higher APYs.
                </p>
              </div>
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Fee Reduction
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  Holding Shark NFTs reduces platform fees by up to 50% based on
                  the number and rarity of NFTs.
                </p>
              </div>
            </div>

            <div className="flex justify-center mt-4 md:mt-8">
              <CTAButton text="Go To Game" className="mx-auto" />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur glow at bottom - moved inline styles to styled-jsx section */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1] opacity-70 bg-bottom-glow"></div>

      <style jsx>{`
        /* Animations for marquee effect */
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-100%, 0, 0);
          }
        }
        @keyframes marquee2 {
          0% {
            transform: translate3d(100%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
          will-change: transform;
        }
        .animate-marquee2 {
          animation: marquee2 25s linear infinite;
          will-change: transform;
        }
        
        /* Bottom glow effect - fixed ESLint issue by moving styles here */
        .bg-bottom-glow {
          width: 600px;
          height: 100px;
          background: radial-gradient(ellipse at center, rgba(0,148,254,0.15) 0%, rgba(16,38,68,0) 70%);
          border-radius: 50%;
          filter: blur(30px);
        }
        
        /* Custom text size for extra small text */
        .text-2xs {
          font-size: 0.7rem;
          line-height: 1rem;
        }
        
        /* Responsive adjustments for small screens */
        @media (max-width: 640px) {
          .bg-bottom-glow {
            width: 300px;
            height: 80px;
          }
        }
      `}</style>
    </section>
  );
}