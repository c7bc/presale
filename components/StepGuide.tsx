"use client";
import React from "react";
import { Wallet, ArrowRight, ShoppingCart, CheckCircle, Download } from "lucide-react";
import BorderedRectangleSVG from "./BorderedRectangleSVG";

const StepGuide = () => {
  const steps = [
    {
      id: 1,
      icon: <Wallet className="w-8 h-8 text-[#26DDFF]" />,
      title: "Connect Your Wallet",
      description: "Click 'Connect Wallet' and select your preferred Solana wallet (Phantom, Solflare, etc.)",
      details: "Make sure you have SOL, USDC, or USDT in your wallet for the purchase."
    },
    {
      id: 2,
      icon: <ArrowRight className="w-8 h-8 text-[#26DDFF]" />,
      title: "Choose Amount",
      description: "Select the number of $SHARK tokens you want to purchase (minimum 1,000 tokens)",
      details: "You can enter the token amount directly or specify how much you want to spend."
    },
    {
      id: 3,
      icon: <ShoppingCart className="w-8 h-8 text-[#26DDFF]" />,
      title: "Select Payment Method",
      description: "Choose between SOL, USDC, or USDT as your payment currency",
      details: "The total cost will be calculated automatically based on current token price."
    },
    {
      id: 4,
      icon: <CheckCircle className="w-8 h-8 text-[#26DDFF]" />,
      title: "Confirm Purchase",
      description: "Review your purchase details and click 'Purchase Tokens' to proceed",
      details: "You'll need to approve the transaction in your wallet. This may take a few moments."
    },
    {
      id: 5,
      icon: <Download className="w-8 h-8 text-[#26DDFF]" />,
      title: "Receive Tokens",
      description: "Your $SHARK tokens will be delivered to your wallet after successful payment",
      details: "You can track your total token balance and purchase history in your dashboard."
    }
  ];

  return (
    <div className="relative w-full py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">
            How to Buy $SHARK Tokens
          </h2>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto">
            Follow these simple steps to purchase your $SHARK tokens and join the presale
          </p>
        </div>

        {/* Steps Grid */}
        <div className="max-w-6xl mx-auto">
          {/* First 3 steps in 3 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-6 md:mb-8">
            {steps.slice(0, 3).map((step, index) => (
              <div key={step.id} className="relative group">
                {/* Card Container */}
                <div className="relative box-border w-full h-[350px] bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[20px] border border-white/10 p-6 md:p-8 transition-all duration-300 hover:bg-[rgba(40,100,151,0.4)] hover:border-white/20 flex flex-col">
                  <BorderedRectangleSVG
                    className="absolute top-0 left-0 w-full h-full opacity-50 group-hover:opacity-80 transition-opacity duration-300"
                    padding={10}
                    radius={20}
                    strokeWidth={2}
                    startColor="#004DF4"
                    endColor="#26DDFF"
                    height={350}
                    width={400}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{step.id}</span>
                      </div>
                      <div className="opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-white/80 mb-4 leading-relaxed flex-grow">
                      {step.description}
                    </p>

                    <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 mt-auto">
                      <p className="text-sm text-white/70 leading-relaxed">
                        💡 {step.details}
                      </p>
                    </div>

                    {/* Connection Line (for larger screens) */}
                    {index < 2 && (
                      <div className="hidden lg:block absolute top-16 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#26DDFF] to-transparent opacity-50"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Last 2 steps in 2 columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
            {steps.slice(3).map((step, index) => (
              <div key={step.id} className="relative group">
                {/* Card Container */}
                <div className="relative box-border w-full h-[350px] bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[20px] border border-white/10 p-6 md:p-8 transition-all duration-300 hover:bg-[rgba(40,100,151,0.4)] hover:border-white/20 flex flex-col">
                  <BorderedRectangleSVG
                    className="absolute top-0 left-0 w-full h-full opacity-50 group-hover:opacity-80 transition-opacity duration-300"
                    padding={10}
                    radius={20}
                    strokeWidth={2}
                    startColor="#004DF4"
                    endColor="#26DDFF"
                    height={350}
                    width={400}
                  />

                  <div className="relative z-10 flex flex-col h-full">
                    {/* Step Number */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center">
                        <span className="text-white font-bold text-lg">{step.id}</span>
                      </div>
                      <div className="opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                        {step.icon}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-white/80 mb-4 leading-relaxed flex-grow">
                      {step.description}
                    </p>

                    <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 mt-auto">
                      <p className="text-sm text-white/70 leading-relaxed">
                        💡 {step.details}
                      </p>
                    </div>

                    {/* Connection Line between last 2 steps */}
                    {index === 0 && (
                      <div className="hidden md:block absolute top-16 -right-4 w-8 h-0.5 bg-gradient-to-r from-[#26DDFF] to-transparent opacity-50"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 md:mt-16">
          <div className="bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[20px] border border-white/10 p-6 md:p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-white/80 mb-6">
              Join thousands of investors already participating in the $SHARK token presale
            </p>
            <button
              onClick={() => {
                const tokenCTASection = document.getElementById("token-cta-section");
                if (tokenCTASection) {
                  tokenCTASection.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="inline-flex items-center px-8 py-4 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-lg font-bold hover:scale-105 transition-transform duration-300"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Start Buying Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StepGuide;