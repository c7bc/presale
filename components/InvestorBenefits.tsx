"use client";

import React, { useRef, useId } from "react";
import BorderedRectangleSVG from "./BorderedRectangleSVG";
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
    <section className="relative w-full py-20">
      {/* Background glow effects */}
      <div
        className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15"
        style={{
          width: "700px",
          height: "700px",
          background:
            "radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(150px)",
        }}
      />

      <div
        className="fixed right-[-500px] top-[30%] transform -translate-y-1/2 z-[-1] opacity-20"
        style={{
          width: "1000px",
          height: "700px",
          background:
            "radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 uppercase">
            Investor Benefits
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto">
            Participating in the $SHARK presale offers numerous advantages
            beyond just potential price appreciation.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8 transition-all duration-300 hover:bg-[rgba(40,100,151,0.35)]"
            >
              {/* <BorderedRectangleSVG
                className="absolute top-0 left-0 w-full h-full"
                padding={5}
                radius={30}
                strokeWidth={2}
                startColor="#004DF4"
                endColor="#26DDFF"
              /> */}

              <div className="relative z-10">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center">
                    <benefit.icon className="w-32 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-3 text-white">
                      {benefit.title}
                    </h3>
                    <p className="text-white/80">{benefit.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Price Growth Potential */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8 mb-16">
          {/* <BorderedRectangleSVG
            className="absolute top-0 left-0 w-full h-full"
            padding={5}
            radius={30}
            strokeWidth={3}
            startColor="#004DF4"
            endColor="#26DDFF"
          /> */}

          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-10 text-center text-white">
              Price Growth Potential
            </h3>

            <div className="relative py-8">
              <div className="grid grid-cols-3 gap-4 relative z-[10]">
                {/* Phase 1 */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-8 z-[20]">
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
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Conector estilizado à direita da Phase 1 */}
                    <div className="absolute right-[-300px] top-1/2 transform -translate-y-1/2 z-[15]" style={{ 
                      width: '280px', 
                      height: '30px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      {/* Linha gradiente */}
                      <div className="relative h-[2px] flex-grow">
                        <div 
                          className="absolute inset-0" 
                          style={{ 
                            background: 'linear-gradient(to right, #00C3FD 0%, rgba(0, 195, 253, 0) 100%)',
                            filter: 'drop-shadow(0 0 3px rgba(0, 195, 253, 0.3))'
                          }}
                        ></div>
                        
                        {/* Linhas pontilhadas decorativas */}
                        <div className="absolute inset-y-0 left-1/3 right-0 flex space-x-1">
                          {Array(6).fill(0).map((_, i) => (
                            <div 
                              key={i}
                              className="h-[2px] w-[4px]" 
                              style={{ 
                                background: '#00C3FD',
                                opacity: 0.8 - (i * 0.13),
                                boxShadow: '0 0 3px rgba(0, 195, 253, 0.4)'
                              }}
                            ></div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Círculo com ícone de seta */}
                      <div 
                        className="flex-shrink-0 ml-1 w-[22px] h-[22px] rounded-full flex items-center justify-center"
                        style={{ 
                          background: 'linear-gradient(135deg, #00C3FD 0%, rgba(0, 195, 253, 0.5) 100%)',
                          boxShadow: '0 0 5px rgba(0, 195, 253, 0.5)'
                        }}
                      >
                        <ChevronRight size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-white/60 mb-1">Phase 1</div>
                    <div className="text-2xl font-bold text-white">$0.01</div>
                    <div className="text-xs text-white/50 mt-1">
                      Current Price
                    </div>
                  </div>
                </div>

                {/* Phase 3 */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-8 z-[20]">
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
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    
                    {/* Conector estilizado à direita da Phase 3 */}
                    <div className="absolute right-[-300px] top-1/2 transform -translate-y-1/2 z-[15]" style={{ 
                      width: '280px', 
                      height: '30px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}>
                      {/* Linha gradiente */}
                      <div className="relative h-[2px] flex-grow">
                        <div 
                          className="absolute inset-0" 
                          style={{ 
                            background: 'linear-gradient(to right, #0194FE 0%, rgba(1, 148, 254, 0) 100%)',
                            filter: 'drop-shadow(0 0 3px rgba(1, 148, 254, 0.3))'
                          }}
                        ></div>
                        
                        {/* Linhas pontilhadas decorativas */}
                        <div className="absolute inset-y-0 left-1/3 right-0 flex space-x-1">
                          {Array(6).fill(0).map((_, i) => (
                            <div 
                              key={i}
                              className="h-[2px] w-[4px]" 
                              style={{ 
                                background: '#0194FE',
                                opacity: 0.8 - (i * 0.13),
                                boxShadow: '0 0 3px rgba(1, 148, 254, 0.4)'
                              }}
                            ></div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Círculo com ícone de seta */}
                      <div 
                        className="flex-shrink-0 ml-1 w-[22px] h-[22px] rounded-full flex items-center justify-center"
                        style={{ 
                          background: 'linear-gradient(135deg, #0194FE 0%, rgba(1, 148, 254, 0.5) 100%)',
                          boxShadow: '0 0 5px rgba(1, 148, 254, 0.5)'
                        }}
                      >
                        <ChevronRight size={14} className="text-white" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-white/60 mb-1">Phase 3</div>
                    <div className="text-2xl font-bold text-white">$0.50</div>
                    <div className="text-xs text-white/50 mt-1">
                      50x from Phase 1
                    </div>
                  </div>
                </div>

                {/* Launch Price */}
                <div className="flex flex-col items-center">
                  <div className="relative mb-8 z-[20]">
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
                      <Rocket className="w-6 h-6 text-white" />
                    </div>
                    {/* A última fase não tem conector */}
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-white/60 mb-1">
                      Launch Price
                    </div>
                    <div className="text-2xl font-bold text-white">$1.00+</div>
                    <div className="text-xs text-white/50 mt-1">
                      100x+ from Phase 1
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 text-center">
                <p className="text-xl text-[#26DDFF] font-medium">
                  Early investors from Phase 1 could see up to 100x returns at
                  launch price
                </p>
                <p className="text-sm text-white/70 mt-2">
                  Based on projected market demand and comparable token
                  performance in the DeFi gaming sector
                </p>
              </div>
            </div>

            <div className="mt-12 flex justify-center">
              <CTAButton text="BUY $SHARK NOW" />
            </div>
          </div>
        </div>

        {/* Exclusive Presale Bonus Tiers */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8">
          {/* <BorderedRectangleSVG
            className="absolute top-0 left-0 w-full h-full"
            padding={5}
            radius={30}
            strokeWidth={3}
            startColor="#004DF4"
            endColor="#26DDFF"
          /> */}

          <div className="relative z-10">
            <h4 className="text-2xl font-bold mb-8 text-center text-white">
              Exclusive Presale Bonus Tiers
            </h4>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/80">
                      Purchase Amount
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/80">
                      Bonus Tokens
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/80">
                      NFT Reward
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-white/80">
                      Staking Boost
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-white/5">
                    <td className="px-6 py-5 text-sm font-medium text-white">
                      $500 - $2,499
                    </td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">+5%</td>
                    <td className="px-6 py-5 text-sm text-white">Bronze NFT</td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">
                      +10% APY
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                    <td className="px-6 py-5 text-sm font-medium text-white">
                      $2,500 - $9,999
                    </td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">+10%</td>
                    <td className="px-6 py-5 text-sm text-white">Silver NFT</td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">
                      +20% APY
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="px-6 py-5 text-sm font-medium text-white">
                      $10,000 - $49,999
                    </td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">+15%</td>
                    <td className="px-6 py-5 text-sm text-white">Gold NFT</td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">
                      +35% APY
                    </td>
                  </tr>
                  <tr className="bg-[rgba(16,38,68,0.3)] backdrop-blur-sm border-l-2 border-[#00C3FD]">
                    <td className="px-6 py-5 text-sm font-medium text-white">
                      $50,000+
                    </td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">+25%</td>
                    <td className="px-6 py-5 text-sm text-white">
                      Diamond NFT
                    </td>
                    <td className="px-6 py-5 text-sm text-[#26DDFF]">
                      +50% APY
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-12 text-center">
              <p className="text-white/80 max-w-3xl mx-auto">
                Earn additional benefits by participating in the presale with
                higher investment amounts. All bonus tokens are subject to the
                same vesting schedule as the regular allocation.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur glow at bottom */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1]"
        style={{
          width: "600px",
          height: "100px",
          background:
            "radial-gradient(ellipse at center, rgba(0,148,254,0.2) 0%, rgba(16,38,68,0) 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />
    </section>
  );
}