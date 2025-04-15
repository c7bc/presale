"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Connection, Transaction, clusterApiUrl } from "@solana/web3.js";
import { useAuth } from "../hooks/useAuth";
import { Loader2, ExternalLink } from "lucide-react";
import { PresaleData } from "@/hooks/usePresaleData";

// List of alternative RPC endpoints
const RPC_ENDPOINTS = [
  "https://api.mainnet-beta.solana.com",
  "https://solana-mainnet.g.alchemy.com/v2/your-api-key", // Replace with your API key if using Alchemy
  "https://rpc.ankr.com/solana", // Public Ankr RPC
  clusterApiUrl("mainnet-beta")
];

// Define accepted currency types
type CurrencyType = "SOL" | "USDT" | "USDC";

// Interface for currency prices
interface CurrencyPrices {
  SOL: number;
  USDT: number;
  USDC: number;
}

interface Phone3DProps {
  presaleData: PresaleData;
  isAuthenticated?: boolean;
  userTokens?: number;
  whitelistStatus?: {
    verified: boolean;
    message: string;
  } | null;
  isLoadingWhitelist?: boolean;
  checkWhitelistStatus?: () => Promise<any>;
}

export default function Phone3D({ 
  presaleData,
  isAuthenticated = false,
  userTokens = 0,
  whitelistStatus = null,
  isLoadingWhitelist = false,
  checkWhitelistStatus
}: Phone3DProps) {
  // Initial angles
  const initialAngleY = -35;
  const initialAngleX = 10;

  // States for dynamically controlling angles
  const [angleY, setAngleY] = useState(initialAngleY);
  const [angleX, setAngleX] = useState(initialAngleX);
  
  // Wallet states
  const { publicKey, sendTransaction } = useWallet();
  const { token, safeDisconnect } = useAuth();
  const [walletConnected, setWalletConnected] = useState(false);
  
  // Whitelist status
  const isWhitelisted = isAuthenticated && whitelistStatus?.verified === true;
  
  // Connection state
  const [isWalletActionInProgress, setIsWalletActionInProgress] = useState(false);
  const walletActionTimeout = useRef<NodeJS.Timeout | null>(null);
  
  // Investment states
  const [investAmount, setInvestAmount] = useState(1);
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyType>("SOL");
  const [tokenPrice, setTokenPrice] = useState(0.01); // Default price in USD
  const [currencyPrices, setCurrencyPrices] = useState<CurrencyPrices>({
    SOL: presaleData?.tokenPrices?.SOL || 250.75,
    USDT: presaleData?.tokenPrices?.USDT || 1,
    USDC: presaleData?.tokenPrices?.USDC || 1
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPurchaseComplete, setIsPurchaseComplete] = useState(false);
  const [transactionId, setTransactionId] = useState("");
  
  // Phase data
  const [currentPhase, setCurrentPhase] = useState(presaleData?.currentPhase?.phase_number || 1);
  const [phaseEndDate, setPhaseEndDate] = useState(new Date(presaleData?.currentPhase?.end_date || Date.now() + 7 * 24 * 60 * 60 * 1000));
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0
  });
  
  // State to detect if on mobile
  const [isMobile, setIsMobile] = useState(false);
  
  // State for whitelist verification
  const [isCheckingVerification, setIsCheckingVerification] = useState(false);
  
  // Function to open Discord link
  const openDiscordVerification = () => {
    window.open('https://discord.gg/ZTJ4pxDBs3', '_blank');
  };

  // Sets token price and other presale data from presaleData prop
  useEffect(() => {
    if (presaleData) {
      // Set token price
      if (presaleData.currentPhase?.token_price) {
        setTokenPrice(presaleData.currentPhase.token_price);
      }
      
      // Set currency prices if available
      if (presaleData.tokenPrices) {
        setCurrencyPrices({
          SOL: presaleData.tokenPrices.SOL || 250.75,
          USDT: presaleData.tokenPrices.USDT || 1,
          USDC: presaleData.tokenPrices.USDC || 1
        });
      }
      
      // Set phase end date
      if (presaleData.currentPhase?.end_date) {
        setPhaseEndDate(new Date(presaleData.currentPhase.end_date));
      }
      
      // Set current phase number
      if (presaleData.currentPhase?.phase_number) {
        setCurrentPhase(presaleData.currentPhase.phase_number);
      }
    }
  }, [presaleData]);

  // Calculate remaining time
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const difference = phaseEndDate.getTime() - now.getTime();

      if (difference <= 0) {
        setTimeRemaining({ days: 0, hours: 0, minutes: 0 });
        clearInterval(timer);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));

      setTimeRemaining({ days, hours, minutes });
    }, 60000); // Update every minute

    // Initial calculation
    const now = new Date();
    const difference = phaseEndDate.getTime() - now.getTime();
    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      setTimeRemaining({ days, hours, minutes });
    }

    return () => clearInterval(timer);
  }, [phaseEndDate]);

  // Check if device is mobile when component mounts
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkIfMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Functions for mouse events
  const handleMouseEnter = () => {
    if (isMobile) {
      setAngleY(0);
      setAngleX(0);
    } else {
      setAngleY(-5);
      setAngleX(2);
    }
  };

  const handleMouseLeave = () => {
    setAngleY(initialAngleY);
    setAngleX(initialAngleX);
  };

  // Track wallet connection state
  useEffect(() => {
    if (publicKey) {
      setWalletConnected(true);
    } else {
      setWalletConnected(false);
    }
  }, [publicKey]);

  // Create robust connection with fallback
  const createRobustConnection = useCallback(() => {
    // Try endpoints in order until one works
    let currentEndpointIndex = 0;

    const getConnection = () => {
      if (currentEndpointIndex >= RPC_ENDPOINTS.length) {
        currentEndpointIndex = 0; // Reset to first endpoint if all fail
      }
      return new Connection(RPC_ENDPOINTS[currentEndpointIndex], "confirmed");
    };

    const tryNextEndpoint = () => {
      currentEndpointIndex++;
      return getConnection();
    };

    return {
      getCurrentConnection: getConnection,
      tryNextEndpoint,
    };
  }, []);

  const robustConnection = createRobustConnection();

  // Toggle wallet connection with enhanced error handling
  const toggleWalletConnection = async () => {
    if (isWalletActionInProgress) {
      console.log("Wallet action already in progress, please wait");
      return;
    }
    
    setIsWalletActionInProgress(true);
    
    try {
      if (walletConnected && publicKey) {
        console.log("Starting safe disconnection process");
        
        // Use safeDisconnect from useAuth hook
        await safeDisconnect();
        
        console.log("Wallet disconnected successfully");
      } else {
        console.log("Opening wallet selection modal");
        
        // Show wallet selection modal
        document.querySelector('.wallet-adapter-button')?.dispatchEvent(
          new MouseEvent('click', { bubbles: true })
        );
      }
    } catch (error) {
      console.error("Error during wallet connection/disconnection:", error);
    }

    // Set a timeout to reset the flag after a delay
    if (walletActionTimeout.current) {
      clearTimeout(walletActionTimeout.current);
    }
    
    walletActionTimeout.current = setTimeout(() => {
      setIsWalletActionInProgress(false);
    }, 3000);
  };
  
  // Clear timeout when component unmounts
  useEffect(() => {
    return () => {
      if (walletActionTimeout.current) {
        clearTimeout(walletActionTimeout.current);
      }
    };
  }, []);
  
  // Currency selection handler
  const handleCurrencyChange = (currency: CurrencyType) => {
    setSelectedCurrency(currency);
    // Reset investment amount when changing currency
    setInvestAmount(1);
  };
  
  // Trigger verification update
  const checkVerificationAgain = async () => {
    if (!checkWhitelistStatus) {
      console.error("checkWhitelistStatus function not provided");
      return;
    }
    
    setIsCheckingVerification(true);
    
    try {
      await checkWhitelistStatus();
    } catch (error) {
      console.error("Error checking whitelist status:", error);
    } finally {
      setTimeout(() => {
        setIsCheckingVerification(false);
      }, 3000);
    }
  };

  // Function to handle token purchase - UPDATED FOR API COMPATIBILITY
  const handlePurchase = useCallback(async () => {
    if (!walletConnected || !publicKey) {
      console.error("Wallet not connected");
      return;
    }

    if (!token) {
      console.error("Authentication token missing");
      return;
    }

    if (investAmount <= 0) {
      console.error("Invalid investment amount");
      return;
    }

    if (!isWhitelisted) {
      console.error("User is not on the whitelist");
      return;
    }

    setIsProcessing(true);

    try {
      // Step 1: Request transaction from backend
      console.log(`[Phone3D] Requesting transaction for investment of ${investAmount} ${selectedCurrency}`);
      
      // Calculate token amount from investment amount
      const tokensToBuy = investAmount * 10000;
      
      const purchaseResponse = await fetch("/api/presale/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          // Parameters for API compatibility (key in docs)
          phaseId: presaleData?.currentPhase?.id,
          paymentCurrency: selectedCurrency,
          paymentAmount: investAmount,
          // Include value as 'amount' for backward compatibility
          amount: tokensToBuy,
          // We don't have paymentTxId yet, it will be generated after the transaction
          paymentTxId: "pending" // This will be replaced by the actual signature after transaction
        }),
      });

      if (!purchaseResponse.ok) {
        const errorData = await purchaseResponse.json();
        throw new Error(errorData.error || "Failed to purchase tokens");
      }

      // Parse response with transaction data
      const purchaseData = await purchaseResponse.json();
      const { serializedTransaction: base64Transaction } = purchaseData;

      if (!base64Transaction) {
        throw new Error("No transaction received from server");
      }

      // Step 2: Deserialize transaction
      console.log("[Phone3D] Deserializing transaction...");
      const transactionBuffer = Buffer.from(base64Transaction, 'base64');
      const transaction = Transaction.from(transactionBuffer);

      // Step 3: Set up connection and get latest blockhash
      const connection = robustConnection.getCurrentConnection();
      
      const latestBlockhash = await connection.getLatestBlockhash('confirmed');
      transaction.recentBlockhash = latestBlockhash.blockhash;
      transaction.feePayer = publicKey;

      // Step 4: Send transaction based on wallet type
      let signature;

      // Check if connected wallet is Phantom and use direct method
      if ("solana" in window && window.solana?.isPhantom) {
        console.log("[Phone3D] Phantom wallet detected, using direct signAndSendTransaction...");
        const phantomProvider = window.solana;
        
        // Ensure Phantom provider is connected
        if (!phantomProvider.isConnected) {
          await phantomProvider.connect();
        }

        // Use Phantom's signAndSendTransaction directly
        const { signature: phantomSignature } = await phantomProvider.signAndSendTransaction(transaction, {
          skipPreflight: false,
          preflightCommitment: 'confirmed',
          maxRetries: 3,
        });
        signature = phantomSignature;
        console.log(`[Phone3D] Transaction sent via Phantom with signature: ${signature}`);
      } else {
        // Fallback to wallet adapter's sendTransaction for non-Phantom wallets
        console.log("[Phone3D] Using adapter sendTransaction for non-Phantom wallet...");
        signature = await sendTransaction(transaction, connection, {
          skipPreflight: false,
          preflightCommitment: 'confirmed',
          maxRetries: 3,
        });
        console.log(`[Phone3D] Transaction sent via wallet adapter with signature: ${signature}`);
      }

      // Step 5: Wait for transaction confirmation
      console.log("[Phone3D] Waiting for transaction confirmation...");
      const confirmation = await connection.confirmTransaction({
        signature,
        blockhash: transaction.recentBlockhash,
        lastValidBlockHeight: latestBlockhash.lastValidBlockHeight,
      }, 'confirmed');

      if (confirmation.value.err) {
        throw new Error("Transaction failed on blockchain");
      }

      // Step 6: Confirm transaction with backend - UPDATED TO USE CORRECT ENDPOINT
      console.log("[Phone3D] Confirming transaction with backend...");
      const confirmResponse = await fetch("/api/presale/confirm-purchase", { // CORRECTED ENDPOINT
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          // Send parameters in the format the API expects
          txId: signature,
          // Include other names for backward compatibility
          transactionSignature: signature,
          paymentTxId: signature, 
          phaseId: presaleData?.currentPhase?.id
        }),
      });

      if (!confirmResponse.ok) {
        const errorData = await confirmResponse.json();
        console.error("[Phone3D] Confirmation failed:", errorData);
        throw new Error(errorData.error || "Failed to confirm token purchase");
      }

      // Purchase successful
      console.log("[Phone3D] Purchase successful!");
      setTransactionId(signature);
      setIsPurchaseComplete(true);

      // Update localStorage with new token count
      try {
        const currentTokens = Number(localStorage.getItem('userTokens') || '0');
        const newTotal = currentTokens + tokensToBuy;
        localStorage.setItem('userTokens', newTotal.toString());
      } catch (error) {
        console.error("Failed to update token count in localStorage:", error);
      }

    } catch (error) {
      console.error("[Phone3D] Error purchasing tokens:", error);
      const errorMessage = error instanceof Error ? error.message : "Failed to purchase tokens";
      alert(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, [walletConnected, publicKey, token, investAmount, selectedCurrency, robustConnection, sendTransaction, isWhitelisted, presaleData?.currentPhase?.id]);

  // Calculate token values based on selected currency
  const tokensToPurchase = investAmount * 10000;
  const investmentInUsd = investAmount * (currencyPrices[selectedCurrency] || 1);
  const potentialValue = tokensToPurchase * 0.5; // Estimated value at launch at $0.50
  const potentialROI = ((potentialValue / investmentInUsd) * 100).toFixed(0);

  // Dynamic border calculation
  const borderRightWidth = Math.abs(angleY) > 0 ? `${Math.abs(angleY) / 2}px` : "10px";
  const borderRightColor = angleY < 0 ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.2)";
  const borderLeftColor = "rgba(0,0,0,0.2)";
  const borderLeftWidth = angleY > 0
    ? `${Math.abs(angleY) / 2}px`
    : `${Math.max(2, 10 - Math.abs(angleY) / 5)}px`;

  // Set fixed dimensions to prevent content shifting
  const phoneContentWidth = "100%";
  const phoneWidth = "w-full max-w-[300px] md:max-w-[330px] lg:max-w-[350px]";

  return (
    <div
      className={`relative ${phoneWidth} z-10 ml-auto`}
      style={{ perspective: "1000px" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Soft blue glow behind the phone */}
      <div className="absolute -z-10 w-[110%] h-[103%] -left-[5%] -top-[1.5%] bg-[#0155AE] opacity-15 rounded-[60px] blur-xl"></div>

      {/* Bottom shadow */}
      <div
        className="absolute -z-10 w-[260px] h-[30px] left-[20px] bottom-[-20px] bg-black opacity-30 rounded-full blur-lg md:w-[280px] lg:w-[300px]"
        style={{
          transform: `translateX(${-70}px) translateY(${20}px)`,
        }}
      ></div>

      {/* Ambient light reflection */}
      <div className="absolute -z-10 w-[60%] h-[30%] left-[50%] top-[-13%] bg-[#0176CA] opacity-12 rounded-full blur-2xl"></div>

      {/* Main phone body with 3D rotation and smooth transition */}
      <div
        className="relative w-full aspect-[1/2] bg-blue-900 rounded-[40px] shadow-[0_10px_40px_-5px_rgba(0,30,60,0.7)] flex items-center justify-center overflow-hidden backdrop-blur-sm"
        style={{
          transform: `rotateY(${angleY}deg) rotateX(${angleX}deg)`,
          transformStyle: "preserve-3d",
          transition: "all 1.5s ease",
          borderRight: `${borderRightWidth} solid ${borderRightColor}`,
          borderLeft: `${borderLeftWidth} solid ${borderLeftColor}`,
          borderTop: "10px solid rgba(0,0,0,0.2)",
          borderBottom: "10px solid rgba(0,0,0,0.2)",
          boxShadow:
            "0 5px 40px -12px rgba(1, 148, 254, 0.5), inset 0 1px 20px rgba(255, 255, 255, 0.15)",
        }}
      >
        {/* Screen */}
        <div
          className="w-[90%] h-[95%] bg-[#001428] rounded-[30px] flex flex-col items-center justify-between p-5"
          style={{
            boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.8)",
            transformStyle: "preserve-3d",
            backgroundImage: "linear-gradient(to bottom, #001c38, #001428)",
          }}
        >
          {!walletConnected ? (
            // Wallet Not Connected View
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
                width: phoneContentWidth,
              }}
            >
              {/* Logo and Phase */}
              <div className="text-center w-full">
                <h2 className="font-bold text-xl text-white mb-1 whitespace-nowrap">$SHARK</h2>
                <div className="inline-block bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-4 py-1 rounded-full">
                  <p className="text-white text-sm font-bold whitespace-nowrap">PHASE {currentPhase}</p>
                </div>
              </div>

              {/* Current price */}
              <div className="text-center">
                <p className="text-white/50 text-xs whitespace-nowrap">Current Price</p>
                <h3 className="text-white text-2xl font-bold whitespace-nowrap">${tokenPrice}</h3>
                <div className="flex justify-center space-x-2 mt-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>

              {/* Connect wallet button */}
              <button 
                onClick={toggleWalletConnection}
                disabled={isWalletActionInProgress}
                className="w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold disabled:opacity-70"
                style={{
                  boxShadow: "0 5px 15px -5px rgba(1, 148, 254, 0.7)",
                }}
              >
                <span className="whitespace-nowrap">
                  {isWalletActionInProgress ? "Processing..." : "Connect Wallet"}
                </span>
              </button>

              {/* Price increase info */}
              <div className="w-full bg-[#0a2541] rounded-xl p-3 text-center">
                <p className="text-white/70 text-[10px] mb-1 whitespace-nowrap">Price increases to $0.10 in:</p>
                <p className="text-white text-xs font-bold whitespace-nowrap">
                  {timeRemaining.days} days {timeRemaining.hours} hours
                </p>
                <button 
                  className="w-full py-2 mt-2 rounded-[8px] bg-gray-700/40 text-white/50 text-[10px] font-bold cursor-not-allowed"
                >
                  <span className="whitespace-nowrap">Connect wallet first</span>
                </button>
              </div>
            </div>
          ) : isAuthenticated && !isWhitelisted ? (
            // Not Whitelisted View
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
                width: phoneContentWidth,
              }}
            >
              {/* Header */}
              <div className="w-full flex justify-between items-center">
                <div className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-bold whitespace-nowrap">PHASE {currentPhase}</p>
                </div>
                <div 
                  className="bg-red-500/20 px-3 py-1 rounded-full cursor-pointer"
                  onClick={toggleWalletConnection}
                >
                  <p className="text-white text-xs font-bold whitespace-nowrap">Disconnect</p>
                </div>
              </div>
              
              {/* Warning icon */}
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-yellow-500/20 mx-auto flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                  </svg>
                </div>
                <h2 className="text-base text-white font-bold mb-1 whitespace-nowrap">Wallet Not Verified</h2>
              </div>
              
              {/* Whitelist Verification */}
              <div className="w-full bg-[#0a2541]/50 rounded-xl p-3">
                <p className="text-white/90 text-[10px] mb-2 text-center whitespace-normal px-1">
                  For Exclusive purposes, our early phases are only available to members of our Discord server.
                </p>
                
                <ol className="text-[9px] text-white/80 space-y-1 list-decimal pl-3 mb-2">
                  <li className="whitespace-nowrap">Join our Discord server</li>
                  <li className="whitespace-nowrap">Go to the verification channel</li>
                  <li className="whitespace-nowrap">Click the verify button</li>
                  <li className="whitespace-nowrap">Fill out the form with your wallet</li>
                  <li className="whitespace-nowrap">Confirm verification</li>
                </ol>
                
                <p className="text-white/70 text-[9px] italic mb-2 whitespace-normal px-1">
                  The process is anonymous and no one will see your wallet.
                </p>
              </div>
              
              {/* Discord button */}
              <button 
                onClick={openDiscordVerification}
                className="w-full py-3 rounded-[12px] bg-indigo-600 text-white text-sm font-bold flex items-center justify-center"
                style={{
                  boxShadow: "0 5px 15px -5px rgba(79, 70, 229, 0.7)",
                }}
              >
                <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                <span className="whitespace-nowrap">Join Discord</span>
              </button>
              
              {/* Verify Again Button */}
              <button 
                onClick={checkVerificationAgain}
                disabled={isCheckingVerification || isLoadingWhitelist}
                className="w-full mt-2 py-2.5 rounded-[12px] bg-gradient-to-tr from-[#00C3FD]/70 via-[#0194FE]/70 to-[#0284E2]/70 text-white text-xs font-bold disabled:opacity-70"
              >
                {isCheckingVerification || isLoadingWhitelist ? (
                  <>
                    <Loader2 className="w-3 h-3 mr-1 animate-spin inline" />
                    <span className="whitespace-nowrap">Verifying...</span>
                  </>
                ) : (
                  <span className="whitespace-nowrap">Verify Again</span>
                )}
              </button>
              
              {/* Discord Link */}
              <div className="w-full text-center">
                <span className="text-white/60 text-[9px] whitespace-nowrap">
                  discord.gg/ZTJ4pxDBs3
                </span>
              </div>
            </div>
          ) : isWhitelisted && isPurchaseComplete ? (
            // Purchase Complete View (only shows if on whitelist)
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
                width: phoneContentWidth,
              }}
            >
              {/* Header */}
              <div className="w-full flex justify-between items-center">
                <div className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-bold whitespace-nowrap">PHASE {currentPhase}</p>
                </div>
                <div 
                  className="bg-red-500/20 px-3 py-1 rounded-full cursor-pointer"
                  onClick={toggleWalletConnection}
                >
                  <p className="text-white text-xs font-bold whitespace-nowrap">Disconnect</p>
                </div>
              </div>
              
              {/* Success message */}
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-green-500/20 mx-auto flex items-center justify-center mb-2">
                  <svg className="w-6 h-6 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <h2 className="text-lg text-white font-bold mb-1 whitespace-nowrap">Purchase Complete!</h2>
                <p className="text-white/70 text-xs mb-2 whitespace-nowrap">Transaction confirmed</p>
              </div>
              
              {/* Transaction Details */}
              <div className="w-full bg-[#0a2541]/50 rounded-xl p-3">
                <div className="text-[10px] space-y-2">
                  <div className="flex justify-between text-white/70">
                    <span className="whitespace-nowrap">Transaction ID:</span>
                    <span className="text-white truncate w-24">
                      {transactionId?.substring(0, 8)}...{transactionId?.substring(transactionId?.length - 4)}
                    </span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span className="whitespace-nowrap">Amount paid:</span>
                    <span className="text-white whitespace-nowrap">{investAmount} {selectedCurrency}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span className="whitespace-nowrap">Tokens purchased:</span>
                    <span className="text-white whitespace-nowrap">{tokensToPurchase.toLocaleString()} $SHARK</span>
                  </div>
                </div>
              </div>
              
              {/* Buy Again Button */}
              <button 
                className="w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold"
                onClick={() => setIsPurchaseComplete(false)}
                style={{
                  boxShadow: "0 5px 15px -5px rgba(1, 148, 254, 0.7)",
                }}
              >
                <span className="whitespace-nowrap">Buy More Tokens</span>
              </button>
              
              {/* Footer Information */}
              <div className="w-full text-center">
                <p className="text-white/70 text-[10px] whitespace-nowrap">25% of tokens unlock at TGE</p>
                <p className="text-white/70 text-[10px] whitespace-nowrap">75% release over 3 months</p>
              </div>
            </div>
          ) : isWhitelisted ? (
            // Wallet Connected & Whitelisted View
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
                width: phoneContentWidth,
              }}
            >
              {/* Header */}
              <div className="w-full flex justify-between items-center">
                <div className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-bold whitespace-nowrap">PHASE {currentPhase}</p>
                </div>
                <div 
                  className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full cursor-pointer"
                  onClick={toggleWalletConnection}
                  style={{ opacity: isWalletActionInProgress ? 0.7 : 1 }}
                >
                  <p className="text-white text-xs font-bold whitespace-nowrap">
                    {isWalletActionInProgress ? "Processing..." : "Disconnect"}
                  </p>
                </div>
              </div>

              {/* Title */}
              <div className="text-center w-full mt-2">
                <h2 className="font-bold text-lg text-white mb-1 whitespace-nowrap">$SHARK Presale</h2>
                <p className="text-white/50 text-xs whitespace-nowrap">Current Price: ${tokenPrice}</p>
              </div>

              {/* Currency Selection */}
              <div className="w-full flex justify-between gap-2 mb-2">
                <button
                  onClick={() => handleCurrencyChange("SOL")}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold ${
                    selectedCurrency === "SOL"
                      ? "bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white"
                      : "bg-[#0a2541]/50 text-white/50"
                  }`}
                >
                  <span className="whitespace-nowrap">SOL</span>
                </button>
                <button
                  onClick={() => handleCurrencyChange("USDT")}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold ${
                    selectedCurrency === "USDT"
                      ? "bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white" 
                      : "bg-[#0a2541]/50 text-white/50"
                  }`}
                >
                  <span className="whitespace-nowrap">USDT</span>
                </button>
                <button
                  onClick={() => handleCurrencyChange("USDC")}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold ${
                    selectedCurrency === "USDC"
                      ? "bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white"
                      : "bg-[#0a2541]/50 text-white/50"
                  }`}
                >
                  <span className="whitespace-nowrap">USDC</span>
                </button>
              </div>

              {/* Value Input */}
              <div className="w-full bg-[#0a2541]/50 rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-white/70 text-[10px] whitespace-nowrap">Amount to invest:</p>
                  <p className="text-white text-xs font-bold whitespace-nowrap">{investAmount} {selectedCurrency}</p>
                </div>
                
                <input 
                  type="range" 
                  min="0.1" 
                  max={selectedCurrency === "SOL" ? "10" : "2500"}
                  step={selectedCurrency === "SOL" ? "0.1" : "10"}
                  value={investAmount}
                  onChange={(e) => setInvestAmount(parseFloat(e.target.value))}
                  title="Investment amount"
                  placeholder="Investment amount"
                  className="w-full h-1 bg-[#0a2541] rounded-lg appearance-none cursor-pointer investment-range"
                />
                
                {/* Details */}
                <div className="mt-3 text-[10px]">
                  <div className="flex justify-between text-white/70">
                    <span className="whitespace-nowrap">You'll receive:</span>
                    <span className="text-white whitespace-nowrap">{tokensToPurchase.toLocaleString()} $SHARK</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span className="whitespace-nowrap">{selectedCurrency} price:</span>
                    <span className="text-white whitespace-nowrap">${currencyPrices[selectedCurrency]?.toFixed(2) || "N/A"}</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span className="whitespace-nowrap">Est. value at launch:</span>
                    <span className="text-white whitespace-nowrap">${potentialValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span className="whitespace-nowrap">Potential ROI:</span>
                    <span className="text-green-400 whitespace-nowrap">+{potentialROI}%</span>
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <button 
                className="w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold disabled:opacity-70"
                style={{
                  boxShadow: "0 5px 15px -5px rgba(1, 148, 254, 0.7)",
                }}
                onClick={handlePurchase}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    <span className="whitespace-nowrap">Processing...</span>
                  </div>
                ) : (
                  <span className="whitespace-nowrap">{`Buy with ${investAmount} ${selectedCurrency}`}</span>
                )}
              </button>

              {/* Price increase info */}
              <div className="w-full text-center">
                <p className="text-white/70 text-[10px] whitespace-nowrap">Price increases to $0.10 in:</p>
                <p className="text-white text-xs font-bold whitespace-nowrap">
                  {timeRemaining.days} days {timeRemaining.hours} hours
                </p>
              </div>
            </div>
          ) : (
            // Fallback view (shouldn't get here, but just in case)
            <div
              className="w-full h-full flex flex-col items-center justify-center py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
                width: phoneContentWidth,
              }}
            >
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 mx-auto flex items-center justify-center mb-2">
                  <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
                </div>
                <h2 className="text-base text-white font-bold mb-1 whitespace-nowrap">Checking Status</h2>
                <p className="text-white/70 text-xs mb-4 whitespace-nowrap">Please wait while we verify your status</p>
                <button 
                  onClick={toggleWalletConnection}
                  className="px-4 py-2 bg-red-500/20 text-white text-xs rounded-full mt-4"
                >
                  <span className="whitespace-nowrap">Disconnect</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Top speaker */}
        <div
          className="absolute top-3 w-16 h-2 bg-blue-700 rounded-full"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Glass light reflection */}
        <div
          className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white to-transparent opacity-[0.03] rounded-t-[30px]"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Side button */}
        <div
          className="absolute -right-[12px] top-[140px] w-[3px] h-[50px] bg-blue-700 rounded-l-none rounded-r-md"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Volume buttons */}
        <div
          className="absolute -left-[12px] top-[120px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
          style={{ transformStyle: "preserve-3d" }}
        ></div>
        <div
          className="absolute -left-[12px] top-[160px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
          style={{ transformStyle: "preserve-3d" }}
        ></div>
      </div>
    </div>
  );
}