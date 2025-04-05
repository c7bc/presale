"use client";

import React from "react";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import CTAButton from "./CTAButton";
import {
  CheckCircle2,
  TrendingUp,
  Award,
  Shield,
  Zap,
  Gem,
  Rocket,
  BarChart3,
  ChevronRight,
} from "lucide-react";

export default function InvestorBenefits() {
  // Benefits data
  const benefits = [
    {
      title: "Early Access Pricing",
      description:
        "Secure tokens at a fraction of the expected launch price, with potential for significant ROI.",
      icon: TrendingUp,
    },
    {
      title: "Exclusive NFT Rewards",
      description:
        "Presale participants receive exclusive NFTs that provide additional utility within the LoanShark ecosystem.",
      icon: Award,
    },
    {
      title: "Enhanced Staking APY",
      description:
        "Presale participants receive boosted staking rewards compared to regular token holders.",
      icon: Zap,
    },
    {
      title: "Governance Rights",
      description:
        "Early investors gain priority voting rights in the LoanShark DAO governance system.",
      icon: Shield,
    },
    {
      title: "Priority Platform Access",
      description:
        "Get early access to new features and products before they're available to the general public.",
      icon: Gem,
    },
    {
      title: "Reduced Platform Fees",
      description:
        "Enjoy discounted fees on all transactions within the LoanShark ecosystem.",
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="relative w-full py-10 md:py-20">
      {/* Background glow effects */}
      <div className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15 w-[700px] h-[700px] bg-left-glow rounded-full blur-[150px]" />
      <div className="fixed right-[-500px] top-[30%] transform -translate-y-1/2 z-[-1] opacity-20 w-[1000px] h-[700px] bg-right-glow rounded-full blur-[100px]" />

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 uppercase">
            Investor Benefits
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Participating in the $SHARK presale offers numerous advantages
            beyond just potential price appreciation.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-8 md:mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8 transition-all duration-300 hover:bg-[rgba(40,100,151,0.35)]"
            >
              <div className="relative z-10">
                <div className="flex items-start space-x-2 md:space-x-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center flex-shrink-0">
                    <benefit.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base md:text-xl mb-2 md:mb-3 text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-white/80 text-xs md:text-sm">{benefit.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Growth Potential */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8 mb-8 md:mb-16">
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-bold mb-6 md:mb-10 text-center text-white">
              Price Growth Potential
            </h3>

            <div className="relative py-4 md:py-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 relative z-[10]">
                {/* Phase 1 */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-4 md:mb-8 z-[20]">
                    <DecorativeCircleSVG
                      circleSize={60}
                      svgScale={1.5}
                      topPosition="40%"
                      leftPosition="40%"
                      primaryStartColor="#004DF4"
                      primaryEndColor="#00C3FD"
                      secondaryStartColor="#26BAD8"
                      secondaryEndColor="#1C3D71"
                      circleStartColor="#00C3FD"
                      circleEndColor="rgba(255, 255, 255, 0)"
                      className="z-[25]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-[30]">
                      <TrendingUp className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    
                    {/* Connector for Phase 1 - Only visible on desktop */}
                    <div className="absolute right-[-300px] top-1/2 transform -translate-y-1/2 z-[15] hidden md:flex connector-phase-1">
                      {/* Gradient line with dots is styled in the CSS */}
                      <div className="relative h-[2px] flex-grow connector-line">
                        {/* Dots are generated in CSS */}
                      </div>
                      
                      {/* Circle with arrow icon */}
                      <div className="flex-shrink-0 ml-1 w-[22px] h-[22px] rounded-full flex items-center justify-center connector-circle-1">
                        <ChevronRight size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs md:text-sm text-white/60 mb-1">Phase 1</div>
                    <div className="text-xl md:text-2xl font-bold text-white">$0.01</div>
                    <div className="text-xs text-white/50 mt-1">
                      Current Price
                    </div>
                  </div>
                </div>

                {/* Phase 3 */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-4 md:mb-8 z-[20]">
                    <DecorativeCircleSVG
                      circleSize={60}
                      svgScale={1.5}
                      topPosition="40%"
                      leftPosition="40%"
                      primaryStartColor="#004DF4"
                      primaryEndColor="#0194FE"
                      secondaryStartColor="#26BAD8"
                      secondaryEndColor="#1C3D71"
                      circleStartColor="#0194FE"
                      circleEndColor="rgba(255, 255, 255, 0)"
                      className="z-[25]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-[30]">
                      <BarChart3 className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    
                    {/* Connector for Phase 3 - Only visible on desktop */}
                    <div className="absolute right-[-300px] top-1/2 transform -translate-y-1/2 z-[15] hidden md:flex connector-phase-2">
                      {/* Gradient line with dots is styled in the CSS */}
                      <div className="relative h-[2px] flex-grow connector-line">
                        {/* Dots are generated in CSS */}
                      </div>
                      
                      {/* Circle with arrow icon */}
                      <div className="flex-shrink-0 ml-1 w-[22px] h-[22px] rounded-full flex items-center justify-center connector-circle-2">
                        <ChevronRight size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs md:text-sm text-white/60 mb-1">Phase 3</div>
                    <div className="text-xl md:text-2xl font-bold text-white">$0.50</div>
                    <div className="text-xs text-white/50 mt-1">
                      50x from Phase 1
                    </div>
                  </div>
                </div>

                {/* Launch Price */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-4 md:mb-8 z-[20]">
                    <DecorativeCircleSVG
                      circleSize={60}
                      svgScale={1.5}
                      topPosition="40%"
                      leftPosition="40%"
                      primaryStartColor="#0194FE"
                      primaryEndColor="#26DDFF"
                      secondaryStartColor="#26BAD8"
                      secondaryEndColor="#1C3D71"
                      circleStartColor="#26DDFF"
                      circleEndColor="rgba(255, 255, 255, 0)"
                      className="z-[25]"
                    />
                    <div className="absolute inset-0 flex items-center justify-center z-[30]">
                      <Rocket className="w-5 h-5 md:w-6 md:h-6 text-white" />
                    </div>
                    {/* No connector for the last phase */}
                  </div>
                  <div className="text-center">
                    <div className="text-xs md:text-sm text-white/60 mb-1">
                      Launch Price
                    </div>
                    <div className="text-xl md:text-2xl font-bold text-white">$1.00+</div>
                    <div className="text-xs text-white/50 mt-1">
                      100x+ from Phase 1
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 md:mt-12 text-center">
                <p className="text-lg md:text-xl text-[#26DDFF] font-medium">
                  Early investors from Phase 1 could see up to 100x returns at
                  launch price
                </p>
                <p className="text-xs md:text-sm text-white/70 mt-2">
                  Based on projected market demand and comparable token
                  performance in the DeFi gaming sector
                </p>
              </div>
            </div>

            <div className="mt-8 md:mt-12 flex justify-center">
              <CTAButton text="BUY $SHARK NOW" />
            </div>
          </div>
        </div>

        {/* Exclusive Presale Bonus Tiers */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8">
          <div className="relative z-10">
            <h4 className="text-xl md:text-2xl font-bold mb-6 md:mb-8 text-center text-white">
              Exclusive Presale Bonus Tiers
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">
                      Purchase Amount
                    </th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">
                      Bonus Tokens
                    </th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">
                      NFT Reward
                    </th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">
                      Staking Boost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">
                      $500 - $2,499
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">+5%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">Bronze NFT</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">
                      +10% APY
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">
                      $2,500 - $9,999
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">+10%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">Silver NFT</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">
                      +20% APY
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">
                      $10,000 - $49,999
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">+15%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">Gold NFT</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">
                      +35% APY
                    </td>
                  </tr>
                  <tr className="bg-[rgba(16,38,68,0.3)] backdrop-blur-sm border-l-2 border-[#00C3FD]">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">
                      $50,000+
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">+25%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">
                      Diamond NFT
                    </td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-[#26DDFF]">
                      +50% APY
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-8 md:mt-12 text-center">
              <p className="text-xs md:text-sm text-white/80 max-w-3xl mx-auto">
                Earn additional benefits by participating in the presale with
                higher investment amounts. All bonus tokens are subject to the
                same vesting schedule as the regular allocation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur glow at bottom */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1] w-[600px] h-[100px] bg-bottom-glow rounded-full blur-[40px]" />

      {/* Add styles to replace inline styles */}
      <style jsx>{`
        /* Background glow effects */
        .bg-left-glow {
          background: radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%);
        }
        
        .bg-right-glow {
          background: radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%);
        }
        
        .bg-bottom-glow {
          background: radial-gradient(ellipse at center, rgba(0,148,254,0.2) 0%, rgba(16,38,68,0) 70%);
        }
        
        /* Connector styles for the price phases */
        .connector-phase-1, .connector-phase-2 {
          width: 280px;
          height: 30px;
          align-items: center;
          justify-content: space-between;
          display: flex;
        }
        
        /* Connector line styles */
        .connector-line {
          position: relative;
        }
        
        .connector-line:before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, #00C3FD 0%, rgba(0, 195, 253, 0) 100%);
          filter: drop-shadow(0 0 3px rgba(0, 195, 253, 0.3));
        }
        
        .connector-line:after {
          content: '';
          position: absolute;
          inset-y: 0;
          left: 33%;
          right: 0;
          display: flex;
          justify-content: space-between;
        }
        
        .connector-circle-1 {
          background: linear-gradient(135deg, #00C3FD 0%, rgba(0, 195, 253, 0.5) 100%);
          box-shadow: 0 0 5px rgba(0, 195, 253, 0.5);
        }
        
        .connector-circle-2 {
          background: linear-gradient(135deg, #0194FE 0%, rgba(1, 148, 254, 0.5) 100%);
          box-shadow: 0 0 5px rgba(1, 148, 254, 0.5);
        }
        
        /* Generate the dots in the connector line */
        .connector-phase-1 .connector-line:after {
          content: '';
          width: 67%;
          display: flex;
          justify-content: space-between;
        }
        
        .connector-phase-1 .connector-line:after {
          background-image: 
            radial-gradient(circle, #00C3FD 50%, transparent 50%),
            radial-gradient(circle, rgba(0, 195, 253, 0.85) 50%, transparent 50%),
            radial-gradient(circle, rgba(0, 195, 253, 0.7) 50%, transparent 50%),
            radial-gradient(circle, rgba(0, 195, 253, 0.55) 50%, transparent 50%),
            radial-gradient(circle, rgba(0, 195, 253, 0.4) 50%, transparent 50%),
            radial-gradient(circle, rgba(0, 195, 253, 0.25) 50%, transparent 50%);
          background-size: 4px 2px;
          background-repeat: no-repeat;
          background-position: 0% 50%, 20% 50%, 40% 50%, 60% 50%, 80% 50%, 100% 50%;
        }
        
        .connector-phase-2 .connector-line:before {
          background: linear-gradient(to right, #0194FE 0%, rgba(1, 148, 254, 0) 100%);
          filter: drop-shadow(0 0 3px rgba(1, 148, 254, 0.3));
        }
        
        .connector-phase-2 .connector-line:after {
          background-image: 
            radial-gradient(circle, #0194FE 50%, transparent 50%),
            radial-gradient(circle, rgba(1, 148, 254, 0.85) 50%, transparent 50%),
            radial-gradient(circle, rgba(1, 148, 254, 0.7) 50%, transparent 50%),
            radial-gradient(circle, rgba(1, 148, 254, 0.55) 50%, transparent 50%),
            radial-gradient(circle, rgba(1, 148, 254, 0.4) 50%, transparent 50%),
            radial-gradient(circle, rgba(1, 148, 254, 0.25) 50%, transparent 50%);
          background-size: 4px 2px;
          background-repeat: no-repeat;
          background-position: 0% 50%, 20% 50%, 40% 50%, 60% 50%, 80% 50%, 100% 50%;
        }
        
        @media (max-width: 768px) {
          /* Hide connectors on mobile */
          .connector-phase-1, .connector-phase-2 {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}