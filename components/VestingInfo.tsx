"use client"

import React from "react";

export default function VestingInfo() {
  return (
    <section className="relative w-full py-10 md:py-20">
      {/* Background glow effects using classes instead of inline styles */}
      <div className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15 w-[700px] h-[700px] bg-left-glow rounded-full blur-[150px]" />
      <div className="fixed right-[-500px] top-[30%] transform -translate-y-1/2 z-[-1] opacity-20 w-[1000px] h-[700px] bg-right-glow rounded-full blur-[100px]" />

      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 relative inline-block uppercase">
            Vesting Schedule
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Our vesting schedule is designed to ensure long-term project stability and prevent market volatility.
          </p>
        </div>

        {/* Vesting Schedule Table */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-4 md:p-8 mb-8 md:mb-12">
          <div className="relative z-10">
            <h3 className="text-xl md:text-2xl font-bold text-white mb-6 md:mb-8 text-center">Token Unlock Timeline</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">Allocation</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">Percentage</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">Vesting Period</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80">Initial Unlock</th>
                    <th className="px-3 md:px-6 py-3 md:py-4 text-left text-xs md:text-sm font-medium text-white/80 hidden md:table-cell">Notes</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-l-2 border-[#00C3FD] bg-[rgba(0,148,254,0.08)] backdrop-blur-sm">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Presale</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">15%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">Immediate</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">100% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      100% of tokens purchased in the presale will be available for in-game usage
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Reserve</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">25%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">24 months</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">0% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      6-month cliff, then linear unlock over 18 months
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Marketing</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">10%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">12 months</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">10% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      Remaining tokens unlock linearly over 12 months
                    </td>
                  </tr>
                  <tr className="border-b border-white/5">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Development</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">20%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">18 months</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">5% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      3-month cliff, then linear unlock over 15 months
                    </td>
                  </tr>
                  <tr className="border-b border-white/5 bg-[rgba(16,38,68,0.3)] backdrop-blur-sm">
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Exchange Listings</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">20%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">12 months</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">15% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      Remaining tokens unlock linearly over 12 months
                    </td>
                  </tr>
                  <tr>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm font-medium text-white">Rewards</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">10%</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">36 months</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white">0% at TGE</td>
                    <td className="px-3 md:px-6 py-3 md:py-5 text-xs md:text-sm text-white/80 hidden md:table-cell">
                      Rewards will be available through gameplay and staking activities
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Info Boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
          {/* TGE Box */}
          <div className="relative box-border w-full bg-[rgba(0,77,244,0.15)] backdrop-blur-[25px] rounded-[20px] md:rounded-[30px] border border-white/10 p-4 md:p-8">
            <div className="absolute top-0 left-0 right-0 bottom-0 rounded-[20px] md:rounded-[30px] overflow-hidden">
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-r from-[rgba(0,195,253,0.1)] to-[rgba(0,77,244,0.05)] blur-3xl opacity-40"></div>
            </div>
            <div className="relative z-10">
              <div className="flex items-start">
                <div className="w-8 h-8 md:w-24 md:h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-3 md:mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-bold text-white mb-1 md:mb-2">TGE (Token Generation Event)</h4>
                  <p className="text-white/70 text-xs md:text-sm">
                    TGE refers to the moment when tokens are created on the blockchain and become transferable. This
                    typically coincides with the end of the presale and the initial DEX listing.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Linear Vesting Box */}
          <div className="relative box-border w-full bg-[rgba(0,77,244,0.15)] backdrop-blur-[25px] rounded-[20px] md:rounded-[30px] border border-white/10 p-4 md:p-8">
            <div className="absolute top-0 left-0 right-0 bottom-0 rounded-[20px] md:rounded-[30px] overflow-hidden">
              <div className="absolute top-[-50%] right-[-50%] w-[200%] h-[200%] bg-gradient-to-l from-[rgba(38,221,255,0.1)] to-[rgba(0,77,244,0.05)] blur-3xl opacity-40"></div>
            </div>
            <div className="relative z-10">
              <div className="flex items-start">
                <div className="w-8 h-8 md:w-24 md:h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-3 md:mr-4">
                  <svg xmlns="http://www.w3.org/2000/svg" width="30" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="16" x2="12" y2="12"></line>
                    <line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                </div>
                <div>
                  <h4 className="text-base md:text-lg font-bold text-white mb-1 md:mb-2">Linear Vesting</h4>
                  <p className="text-white/70 text-xs md:text-sm">
                    Linear vesting means tokens are released gradually over time in equal amounts, rather than all
                    at once. This helps prevent large sell-offs and promotes long-term holding.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur glow at bottom */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1] w-[600px] h-[100px] bg-bottom-glow rounded-full blur-[40px]" />

      {/* Add styles to replace inline styles */}
      <style jsx>{`
        .bg-left-glow {
          background: radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%);
        }
        
        .bg-right-glow {
          background: radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%);
        }
        
        .bg-bottom-glow {
          background: radial-gradient(ellipse at center, rgba(0,148,254,0.2) 0%, rgba(16,38,68,0) 70%);
        }
      `}</style>
    </section>
  );
}