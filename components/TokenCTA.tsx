import React, { useState } from "react";
import { Wallet, AlertCircle, Check, Info, Loader2 } from "lucide-react";
import BorderedRectangleSVG from "./BorderedRectangleSVG";

export default function TokenCTA() {
  // Presale phases data
  const [phases] = useState([
    {
      phase: 1,
      price: "$0.01",
      totalTokens: 40000000,
      soldTokens: 40000000,
      status: "completed",
      nextPrice: "$0.10",
      potentialROI: "10x",
    },
    {
      phase: 2,
      price: "$0.10",
      totalTokens: 50000000,
      soldTokens: 12500000,
      status: "active",
      nextPrice: "$0.50",
      potentialROI: "5x",
    },
    {
      phase: 3,
      price: "$0.50",
      totalTokens: 60000000,
      soldTokens: 0,
      status: "upcoming",
      nextPrice: "$1.00+",
      potentialROI: "2x+",
    },
  ]);

  // Token Purchase states
  const [isConnected, setIsConnected] = useState(false);
  const [tokenAmount, setTokenAmount] = useState(10000);
  const [useSOL, setUseSOL] = useState(true);
  const [isPurchaseComplete, setIsPurchaseComplete] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Current price based on active phase
  const currentPrice = 0.10;

  // Exchange rates (for demo purposes)
  const solPrice = 100; // $100 per SOL
  const solAmount = (tokenAmount * currentPrice) / solPrice;

  // Potential value calculations
  const potentialValue = tokenAmount * 0.5; // Estimated value at launch
  const potentialROI = (potentialValue / (tokenAmount * currentPrice) - 1) * 100;

  const handleConnectWallet = () => {
    setIsConnected(true);
  };

  const handlePurchase = () => {
    // Simulate transaction
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsPurchaseComplete(true);
      setTransactionId("Tx" + Math.random().toString(36).substring(2, 15));
    }, 2000);
  };

  const handleSliderChange = (event: React.ChangeEvent<HTMLInputElement>): void  => {
    const value = parseInt(event.target.value);
    if (!isNaN(value) && value >= 1000 && value <= 1000000) {
      setTokenAmount(value);
    }
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>): void  => {
    const value = parseInt(event.target.value);
    if (!isNaN(value) && value >= 0 && value <= 1000000) {
      setTokenAmount(value);
    }
  };

  const togglePaymentMethod = () => {
    setUseSOL(!useSOL);
  };

  // Function to generate width classes based on percentage
  const getProgressWidth = (soldTokens: number, totalTokens: number) => {
    const percentage = (soldTokens / totalTokens) * 100;
    
    // Map percentage to Tailwind width classes
    if (percentage <= 0) return 'w-0';
    if (percentage <= 10) return 'w-[10%]';
    if (percentage <= 20) return 'w-[20%]';
    if (percentage <= 25) return 'w-1/4';
    if (percentage <= 30) return 'w-[30%]';
    if (percentage <= 40) return 'w-[40%]';
    if (percentage <= 50) return 'w-1/2';
    if (percentage <= 60) return 'w-[60%]';
    if (percentage <= 70) return 'w-[70%]';
    if (percentage <= 75) return 'w-3/4';
    if (percentage <= 80) return 'w-[80%]';
    if (percentage <= 90) return 'w-[90%]';
    return 'w-full';
  };

  return (
    <div className="relative w-full py-10 md:py-16 lg:py-20">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 md:mb-12 lg:mb-16 text-center">
          $SHARK TOKEN PRESALE
        </h2>

        <div className="flex flex-col lg:flex-row gap-6 md:gap-8">
          {/* Left Card - Presale Phases */}
          <div className="w-full lg:w-1/2">
            <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-4 sm:p-6 md:p-8 min-h-[650px] md:min-h-[700px]">
              <BorderedRectangleSVG
                className="absolute top-0 left-0 w-full h-full"
                padding={20}
                radius={50}
                strokeWidth={5}
                startColor="#004DF4"
                endColor="#26DDFF"
                height={2000}
                width={1200}
              />

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 md:mb-8 text-center">
                  Presale Phases
                </h3>

                <div className="space-y-6 md:space-y-10">
                  {phases.map((phase) => (
                    <div key={phase.phase} className="space-y-3 md:space-y-4">
                      <div className="flex justify-between items-center">
                        <h4 className="font-semibold text-lg md:text-xl text-white">Phase {phase.phase}</h4>
                        <span
                          className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                            phase.status === "active"
                              ? "bg-[rgba(0,255,128,0.2)] text-green-400 border border-green-500/30"
                              : phase.status === "upcoming"
                                ? "bg-[rgba(0,128,255,0.2)] text-blue-400 border border-blue-500/30"
                                : "bg-white/10 text-white/60 border border-white/20"
                          }`}
                        >
                          {phase.status.charAt(0).toUpperCase() + phase.status.slice(1)}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-3">
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">Price</p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">{phase.price}</p>
                        </div>
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">Next Price</p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">{phase.nextPrice}</p>
                        </div>
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">Potential ROI</p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">{phase.potentialROI}</p>
                        </div>
                      </div>

                      <div className="w-full bg-[rgba(0,77,244,0.3)] rounded-full h-2">
                        <div 
                          className={`bg-gradient-to-r from-[#00C3FD] to-[#0194FE] h-2 rounded-full ${getProgressWidth(phase.soldTokens, phase.totalTokens)}`}
                        ></div>
                      </div>

                      <div className="flex justify-between text-xs sm:text-sm text-white/70">
                        <span>{phase.soldTokens.toLocaleString()} $SHARK</span>
                        <span>{phase.totalTokens.toLocaleString()} $SHARK</span>
                      </div>

                      {phase.status === "active" && (
                        <>
                          <div className="text-xs sm:text-sm text-white/90">
                            <div className="flex items-center">
                              <div className="w-2 h-2 rounded-full bg-[#26DDFF] animate-pulse mr-2"></div>
                              <p>
                                <span className="text-[#26DDFF] font-medium">
                                  {((phase.totalTokens - phase.soldTokens) / 1000000).toFixed(1)}M
                                </span>{" "}
                                tokens remaining at this price
                              </p>
                            </div>
                          </div>

                          <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 md:p-4 text-xs sm:text-sm">
                            <p className="text-white/90">
                              <span className="font-bold text-[#26DDFF]">Hot!</span> Tokens are selling fast in this phase. Don&apos;t miss the
                              opportunity to buy at {phase.price} before the price increases to {phase.nextPrice}.
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 md:mt-10 pt-4 md:pt-6 border-t border-white/10">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-white/70 mb-1 md:mb-2">Total Allocation for Presale</p>
                    <p className="text-xl md:text-2xl font-bold text-white">150,000,000 $SHARK</p>
                    <p className="text-xs text-white/50 mt-1">15% of Total Supply</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Card - Purchase Interface */}
          <div className="w-full lg:w-1/2 mt-6 lg:mt-0">
            <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-4 sm:p-6 md:p-8 min-h-[650px] md:min-h-[700px]">
              <BorderedRectangleSVG
                className="absolute top-0 left-0 w-full h-full"
                padding={20}
                radius={50}
                strokeWidth={5}
                startColor="#004DF4"
                endColor="#26DDFF"
                height={1200}
                width={1000}
              />

              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-6 md:mb-8 text-center">
                  Purchase $SHARK Tokens
                </h3>

                {!isConnected ? (
                  <div className="flex flex-col justify-center items-center h-[400px] md:h-[500px]">
                    <div className="w-16 md:w-20 h-16 md:h-20 mb-4 md:mb-6 bg-[rgba(0,77,244,0.2)] rounded-full flex items-center justify-center">
                      <Wallet className="w-8 md:w-10 h-8 md:h-10 text-[#26DDFF]" />
                    </div>
                    <p className="mb-6 text-white/80 text-center text-sm sm:text-base">Connect your wallet to purchase $SHARK tokens</p>
                    <button
                      onClick={handleConnectWallet}
                      className="flex items-center justify-center px-5 md:px-6 py-2.5 md:py-3 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold"
                    >
                      <Wallet className="w-4 h-4 mr-2" />
                      <span>Connect Wallet</span>
                    </button>
                  </div>
                ) : isPurchaseComplete ? (
                  <div className="space-y-4 md:space-y-6">
                    <div className="flex items-center justify-center mb-2 md:mb-4">
                      <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-[rgba(0,255,128,0.2)] flex items-center justify-center">
                        <Check className="h-6 md:h-8 w-6 md:w-8 text-green-400" />
                      </div>
                    </div>

                    <div className="bg-[rgba(0,255,128,0.1)] border border-green-500/30 rounded-lg p-3 md:p-4 text-green-400 text-sm sm:text-base">
                      <div className="flex">
                        <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5" />
                        <p>
                          Transaction successful! Your tokens will be available after the presale ends.
                        </p>
                      </div>
                    </div>

                    <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-lg p-3 md:p-4 space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base">
                      <div className="flex justify-between">
                        <span className="text-white/60">Transaction ID:</span>
                        <span className="font-mono text-xs md:text-sm text-white">{transactionId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Tokens Purchased:</span>
                        <span className="text-white">{tokenAmount.toLocaleString()} $SHARK</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Price Per Token:</span>
                        <span className="text-white">${currentPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Total Paid:</span>
                        <span className="text-white">{useSOL ? `${solAmount.toFixed(4)} SOL` : `$${(tokenAmount * currentPrice).toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Estimated Value at Launch:</span>
                        <span className="text-[#26DDFF]">${potentialValue.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Potential ROI:</span>
                        <span className="text-[#26DDFF]">+{potentialROI.toFixed(0)}%</span>
                      </div>
                    </div>

                    <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 md:p-4 text-xs sm:text-sm">
                      <div className="flex">
                        <Info className="h-4 md:h-5 w-4 md:w-5 text-[#26DDFF] mr-2 flex-shrink-0 mt-0.5" />
                        <p className="text-white/80">
                          Your tokens will be available for claiming after the presale ends. You&apos;ll receive 25% of your tokens
                          immediately at TGE, with the remaining 75% vesting linearly over 3 months.
                        </p>
                      </div>
                    </div>

                    <button 
                      onClick={() => setIsPurchaseComplete(false)} 
                      className="w-full px-4 md:px-6 py-3 md:py-4 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold"
                    >
                      Purchase More Tokens
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 md:space-y-6">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <label htmlFor="token-amount" className="text-white/80 text-sm sm:text-base">Number of Tokens</label>
                        <span className="text-xs sm:text-sm text-white/60">Max: 1,000,000</span>
                      </div>
                      <input
                        type="range"
                        id="token-amount"
                        min="1000"
                        max="1000000"
                        step="1000"
                        value={tokenAmount}
                        onChange={handleSliderChange}
                        className="w-full h-2 bg-[rgba(0,77,244,0.3)] rounded-lg appearance-none cursor-pointer"
                        aria-label="Select number of tokens"
                      />
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-white/60 text-xs sm:text-sm">1,000</span>
                        <input
                          type="number"
                          value={tokenAmount}
                          onChange={handleInputChange}
                          className="w-24 sm:w-28 px-2 sm:px-3 py-1.5 sm:py-2 bg-[rgba(30,90,140,0.27)] rounded-lg text-white border border-white/10 text-center"
                          aria-label="Enter token amount"
                        />
                        <span className="text-white/60 text-xs sm:text-sm">1,000,000</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div 
                        className={`relative w-9 sm:w-10 h-5 sm:h-6 rounded-full ${useSOL ? 'bg-[#0194FE]' : 'bg-[rgba(30,90,140,0.27)]'} cursor-pointer`}
                        onClick={togglePaymentMethod}
                      >
                        <div className={`absolute top-1 ${useSOL ? 'left-5' : 'left-1'} w-3 sm:w-4 h-3 sm:h-4 bg-white rounded-full transition-all`}></div>
                      </div>
                      <span className="text-white/80 text-xs sm:text-sm flex items-center">
                        Pay with
                        <span
                          className={`ml-1 px-2 py-0.5 rounded text-xs font-medium ${
                            useSOL
                              ? "bg-[rgba(0,77,244,0.2)] text-[#26DDFF] border border-blue-500/30"
                              : "bg-[rgba(0,255,128,0.2)] text-green-400 border border-green-500/30"
                          }`}
                        >
                          {useSOL ? "SOL" : "USDC"}
                        </span>
                      </span>
                    </div>

                    <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-lg p-3 md:p-4 space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base">
                      <div className="flex justify-between">
                        <span className="text-white/60">Price Per Token:</span>
                        <span className="text-white">${currentPrice}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Total Cost:</span>
                        <span className="text-white">{useSOL ? `${solAmount.toFixed(4)} SOL` : `$${(tokenAmount * currentPrice).toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Tokens to Receive:</span>
                        <span className="text-white">{tokenAmount.toLocaleString()} $SHARK</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-white/60">Potential Value at Launch:</span>
                        <div className="group relative">
                          <span className="text-[#26DDFF] flex items-center">
                            ${potentialValue.toFixed(2)}
                            <Info className="h-3 sm:h-3.5 w-3 sm:w-3.5 ml-1 text-white/40" />
                          </span>
                          <div className="absolute bottom-full mb-2 right-0 opacity-0 group-hover:opacity-100 transition-opacity bg-[rgba(30,90,140,0.9)] text-white text-xs p-2 rounded w-36 sm:w-48 pointer-events-none">
                            Estimated value based on projected launch price of $0.50
                          </div>
                        </div>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Potential ROI:</span>
                        <span className="text-[#26DDFF]">+{potentialROI.toFixed(0)}%</span>
                      </div>
                    </div>

                    <div>
                      <button
                        onClick={handlePurchase}
                        disabled={isProcessing}
                        className="w-full px-4 md:px-6 py-3 md:py-4 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold disabled:opacity-70"
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin inline" />
                            Processing...
                          </>
                        ) : (
                          "Purchase Tokens"
                        )}
                      </button>
                    </div>

                    <p className="text-xs text-white/50 text-center">
                      By purchasing tokens, you agree to our Terms of Service and Privacy Policy.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}