"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";
import { useAuth } from "../hooks/useAuth";
import { Loader2, ExternalLink } from "lucide-react";
import { PresaleData } from "@/hooks/usePresaleData";
import { robustConnection } from "../utils/connectionConfig";
import toast from "react-hot-toast"; // Import toast notification
import styles from "./Phone3D.module.scss";

// Define accepted currency types
type CurrencyType = "SOL" | "USDT" | "USDC";

// Interface for currency prices
interface CurrencyPrices {
  SOL: number;
  USDT: number;
  USDC: number;
}

// Whitelist status interface
interface WhitelistStatus {
  verified: boolean;
  message: string;
}

// Error with additional properties interface
interface ExtendedError extends Error {
  message: string;
  [key: string]: unknown;
}

interface Phone3DProps {
  presaleData: PresaleData;
  isAuthenticated?: boolean;
  userTokens?: number;
  whitelistStatus?: WhitelistStatus | null;
  isLoadingWhitelist?: boolean;
  checkWhitelistStatus?: () => Promise<WhitelistStatus | null>;
  initialChecksDone?: boolean; // New property added
  onPurchaseComplete?: (forceRefresh?: boolean) => Promise<void>; // Additional property
}

export default function Phone3D({ 
  presaleData,
  isAuthenticated = false,
  whitelistStatus = null,
  isLoadingWhitelist = false,
  checkWhitelistStatus,
  initialChecksDone = false, // Default value for the new property
  onPurchaseComplete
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
  
  // Local whitelist status state - NEW!
  const [localWhitelistStatus, setLocalWhitelistStatus] = useState<WhitelistStatus | null>(whitelistStatus);
  const [isVerifyingLocally, setIsVerifyingLocally] = useState(false);
  
  // Whitelist status - prioritize local state over prop
  const isWhitelisted = isAuthenticated && (localWhitelistStatus?.verified || whitelistStatus?.verified);
  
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
  
  // Direct whitelist verification - NEW FUNCTION!
  const verifyWhitelistDirectly = useCallback(async () => {
    if (!token || !isAuthenticated) {
      console.log("[Phone3D] No token or not authenticated, can't verify whitelist");
      return null;
    }
    
    setIsVerifyingLocally(true);
    console.log("[Phone3D] Directly verifying whitelist status");
    
    try {
      const response = await fetch('/api/presale/whitelist-verification', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`Whitelist verification failed: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("[Phone3D] Direct whitelist verification result:", data);
      setLocalWhitelistStatus(data);
      return data;
    } catch (error) {
      console.error("[Phone3D] Direct whitelist verification error:", error);
      return null;
    } finally {
      setIsVerifyingLocally(false);
    }
  }, [token, isAuthenticated]);

  // Fetch user status directly - NEW FUNCTION!
  const fetchUserStatusDirectly = useCallback(async () => {
    if (!token || !isAuthenticated) {
      console.log("[Phone3D] No token or not authenticated, can't fetch user status");
      return null;
    }
    
    console.log("[Phone3D] Directly fetching user status");
    
    try {
      const response = await fetch('/api/presale/user-status', {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error(`User status fetch failed: ${response.status}`);
      }
      
      const data = await response.json();
      console.log("[Phone3D] Direct user status result:", data);
      
      // Store tokens in localStorage for persistence
      if (data.totalTokens !== undefined) {
        try {
          localStorage.setItem('userTokens', data.totalTokens.toString());
        } catch (e) {
          console.error("Failed to update localStorage with token count", e);
        }
      }
      
      return data;
    } catch (error) {
      console.error("[Phone3D] Direct user status fetch error:", error);
      return null;
    }
  }, [token, isAuthenticated]);
  
  // Trigger direct API calls when wallet connects
  useEffect(() => {
    if (publicKey) {
      setWalletConnected(true);
      
      // If authenticated but not checked yet, perform direct API calls
      if (isAuthenticated && token && !localWhitelistStatus) {
        console.log("[Phone3D] Wallet connected and authenticated, performing direct API calls");
        
        // Execute both checks in parallel
        Promise.all([
          verifyWhitelistDirectly(),
          fetchUserStatusDirectly()
        ]).then(([whitelistData, userData]) => {
          console.log("[Phone3D] All direct API calls completed", { whitelistData, userData });
        });
      }
    } else {
      setWalletConnected(false);
      setLocalWhitelistStatus(null); // Reset local whitelist status when wallet disconnects
    }
  }, [publicKey, isAuthenticated, token, verifyWhitelistDirectly, fetchUserStatusDirectly, localWhitelistStatus]);

  // Update local whitelist status when prop changes
  useEffect(() => {
    if (whitelistStatus && (!localWhitelistStatus || whitelistStatus.verified !== localWhitelistStatus.verified)) {
      setLocalWhitelistStatus(whitelistStatus);
    }
  }, [whitelistStatus, localWhitelistStatus]);

  // Dynamic border styles based on angle - added to styles
  const getBorderClasses = () => {
    return {
      borderRightWidth: Math.abs(angleY) > 0 ? `${Math.abs(angleY) / 2}px` : "10px",
      borderRightColor: angleY < 0 ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.2)",
      borderLeftColor: "rgba(0,0,0,0.2)",
      borderLeftWidth: angleY > 0
        ? `${Math.abs(angleY) / 2}px`
        : `${Math.max(2, 10 - Math.abs(angleY) / 5)}px`,
      transform: `rotateY(${angleY}deg) rotateX(${angleX}deg)`
    };
  };

  // Function to open Discord link
  const openDiscordVerification = () => {
    window.open('https://discord.gg/lshark', '_blank');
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
          SOL: presaleData.tokenPrices.SOL || currencyPrices.SOL,
          USDT: presaleData.tokenPrices.USDT || currencyPrices.USDT,
          USDC: presaleData.tokenPrices.USDC || currencyPrices.USDC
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
  }, [presaleData, currencyPrices.SOL, currencyPrices.USDT, currencyPrices.USDC]);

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

  // Mecanismo de backup para evitar loading infinito
  const [internalChecksDone, setInternalChecksDone] = useState(false);
  
  // Verifica se o estado de autenticação está estável e força concluir as verificações após um tempo
  useEffect(() => {
    if (isAuthenticated && !internalChecksDone) {
      const timer = setTimeout(() => {
        console.log("[Phone3D] Forcing internal checks done after timeout");
        setInternalChecksDone(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, internalChecksDone]);

  // Toggle wallet connection with enhanced error handling
  const toggleWalletConnection = async () => {
    if (isWalletActionInProgress) {
      toast.error("Wallet action in progress, please wait");
      return;
    }
    
    setIsWalletActionInProgress(true);
    
    try {
      if (walletConnected && publicKey) {
        console.log("Starting safe disconnection process");
        
        // Use safeDisconnect from useAuth hook
        await safeDisconnect();
        
        toast.success("Wallet disconnected successfully");
      } else {
        console.log("Opening wallet selection modal");
        
        // Show wallet selection modal
        document.querySelector('.wallet-adapter-button')?.dispatchEvent(
          new MouseEvent('click', { bubbles: true })
        );
      }
    } catch (error) {
      console.error("Error during wallet connection/disconnection:", error);
      toast.error("Failed to connect/disconnect wallet");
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
      toast.error("Verification function not available");
      return;
    }
    
    setIsCheckingVerification(true);
    const verifyToast = toast.loading("Checking verification status...");
    
    try {
      await checkWhitelistStatus();
      toast.success("Verification status updated", { id: verifyToast });
    } catch (error) {
      console.error("Error checking whitelist status:", error);
      toast.error("Failed to check verification status", { id: verifyToast });
    } finally {
      setTimeout(() => {
        setIsCheckingVerification(false);
      }, 3000);
    }
  };

  // FIXED: Calculate tokens based on investment amount and token price
  const calculateTokenAmount = (amount: number, currency: CurrencyType): number => {
    // Convert amount to USD based on currency
    let amountInUSD: number;
    switch (currency) {
      case "SOL":
        amountInUSD = amount * currencyPrices.SOL;
        break;
      case "USDT":
      case "USDC":
        amountInUSD = amount; // Already in USD
        break;
      default:
        amountInUSD = amount * currencyPrices.SOL;
    }
    
    // Calculate tokens based on USD amount and token price
    return Math.floor(amountInUSD / tokenPrice);
  };

  // Calculate tokens based on current investment and currency
  const tokensToPurchase = calculateTokenAmount(investAmount, selectedCurrency);
  
  // Calculate investment value in USD for ROI calculations
  const investmentInUsd = investAmount * (selectedCurrency === "SOL" ? currencyPrices.SOL : 1);
  
  // Estimated value at launch at $0.50 per token
  const potentialValue = tokensToPurchase * 0.5;
  
  // Calculate ROI as percentage
  const potentialROI = ((potentialValue / investmentInUsd - 1) * 100).toFixed(0);

  // UPDATED: Purchase function with proper error handling and token calculations
  const handlePurchase = useCallback(async () => {
    if (!walletConnected || !publicKey) {
      toast.error("Wallet not connected");
      return;
    }

    if (!token) {
      toast.error("Authentication token missing");
      return;
    }

    if (investAmount <= 0) {
      toast.error("Please enter a valid investment amount");
      return;
    }

    // Calculate tokens to purchase based on investment amount and current price
    const finalTokenAmount = calculateTokenAmount(investAmount, selectedCurrency);
    
    if (finalTokenAmount < 1000) {
      toast.error("Minimum purchase is 1,000 $SHARK");
      return;
    }
    
    if (finalTokenAmount > 1000000) {
      toast.error("Maximum purchase is 1,000,000 $SHARK");
      return;
    }

    if (!isWhitelisted) {
      toast.error("You need to be whitelisted to participate");
      return;
    }

    setIsProcessing(true);
    const purchaseToast = toast.loading("Preparing transaction...");

    try {
      // Step 1: Request transaction from backend
      console.log(`[Phone3D] Requesting transaction for investment of ${investAmount} ${selectedCurrency} (${finalTokenAmount} tokens)`);
      
      const purchaseResponse = await fetch("/api/presale/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ 
          phaseId: presaleData?.currentPhase?.id,
          paymentCurrency: selectedCurrency,
          paymentAmount: investAmount,
          paymentTxId: "pending",
          amount: finalTokenAmount
        }),
      });

      if (!purchaseResponse.ok) {
        const errorData = await purchaseResponse.json();
        toast.dismiss(purchaseToast);
        toast.error(errorData.error || "Failed to purchase tokens");
        throw new Error(errorData.error || "Failed to purchase tokens");
      }

      // Parse response with transaction data
      const purchaseData = await purchaseResponse.json();
      const { serializedTransaction: base64Transaction, lastValidBlockHeight } = purchaseData;

      if (!base64Transaction) {
        toast.dismiss(purchaseToast);
        toast.error("No transaction received from server");
        throw new Error("No transaction received from server");
      }

      // Step 2: Deserialize transaction
      console.log("[Phone3D] Deserializing transaction...");
      const transactionBuffer = Buffer.from(base64Transaction, 'base64');
      const transaction = Transaction.from(transactionBuffer);
      
      // Step 3: Get latest blockhash using robustConnection
      let latestBlockhash;
      try {
        console.log("[Phone3D] Getting latest blockhash using robustConnection...");
        latestBlockhash = await robustConnection.getLatestBlockhash('confirmed');
        transaction.recentBlockhash = latestBlockhash.blockhash;
        transaction.feePayer = publicKey;
      } catch (error) {
        console.error("[Phone3D] Error getting blockhash:", error);
        toast.dismiss(purchaseToast);
        toast.error("Failed to get latest blockhash. Please try again.");
        throw new Error("Failed to get latest blockhash. Please try again.");
      }

      // Step 4: Send transaction via robustConnection or directly via Phantom
      let signature;
      try {
        toast.loading("Please sign the payment transaction...", { id: purchaseToast });
        console.log("[Phone3D] Preparing to send transaction...");
        
        // Check if the connected wallet is Phantom and use direct method
        if ("solana" in window && window.solana?.isPhantom) {
          console.log("[Phone3D] Detected Phantom wallet, using direct signAndSendTransaction...");
          const phantomProvider = window.solana;
          
          // Ensure the Phantom provider is connected
          if (!phantomProvider.isConnected) {
            await phantomProvider.connect();
          }

          // Use Phantom's signAndSendTransaction directly
          const { signature: phantomSignature } = await phantomProvider.signAndSendTransaction(transaction, {
            skipPreflight: false, // Verify transaction before sending
            preflightCommitment: 'confirmed', // Confirmation level
            maxRetries: 3, // Retry attempts
          });
          signature = phantomSignature;
          console.log(`[Phone3D] Transaction sent via Phantom direct method with signature: ${signature}`);
        } else {
          // Fallback to wallet adapter's sendTransaction for non-Phantom wallets
          console.log("[Phone3D] Using wallet adapter sendTransaction for non-Phantom wallet...");
          signature = await robustConnection.sendTransaction(transaction, {
            publicKey, 
            sendTransaction
          });
          console.log(`[Phone3D] Transaction sent via wallet adapter with signature: ${signature}`);
        }
        
        toast.loading("Processing payment transaction...", { id: purchaseToast });
      } catch (error) {
        console.error("[Phone3D] Error sending transaction:", error);
        
        toast.dismiss(purchaseToast);
        
        // Provide clear error messages based on the error type
        const err = error as ExtendedError;
        if (err.message?.includes("Transaction simulation failed")) {
          if (selectedCurrency === 'SOL') {
            toast.error("Insufficient SOL balance for this purchase");
          } else {
            toast.error(`Insufficient ${selectedCurrency} balance for this purchase`);
          }
        } else if (err.message?.includes("User rejected")) {
          toast.error("Transaction was rejected by user");
        } else {
          toast.error(err.message || "Failed to send transaction");
        }
        throw error; // Rethrow to halt execution
      }

      // Step 5: Wait for transaction confirmation
      try {
        console.log("[Phone3D] Waiting for transaction confirmation...");
        const confirmation = await robustConnection.confirmTransaction({
          signature,
          blockhash: transaction.recentBlockhash!,
          lastValidBlockHeight,
        }, 'confirmed');

        if (confirmation?.value?.err) {
          toast.dismiss(purchaseToast);
          toast.error(`Transaction failed on blockchain: ${JSON.stringify(confirmation.value.err)}`);
          throw new Error(`Transaction failed on blockchain: ${JSON.stringify(confirmation.value.err)}`);
        }
        
        toast.loading("Payment confirmed! Processing tokens...", { id: purchaseToast });
      } catch (error) {
        console.error("[Phone3D] Transaction confirmation error:", error);
        toast.dismiss(purchaseToast);
        toast.error("Transaction confirmation failed. Please check your wallet for details.");
        throw error;
      }

      // Step 6: Confirm transaction with the backend to receive tokens
      try {
        console.log("[Phone3D] Confirming transaction with backend to receive tokens...");
        
        // Store the token to avoid synchronization problems
        const authToken = token;
        
        const confirmResponse = await fetch("/api/presale/confirm-purchase", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            txId: signature,
            transactionSignature: signature,
            phaseId: presaleData?.currentPhase?.id,
            token: authToken,
            tokenAmount: finalTokenAmount,
            paymentAmount: investAmount,
            paymentCurrency: selectedCurrency
          }),
        });
      
        if (!confirmResponse.ok) {
          let errorData;
          try {
            errorData = await confirmResponse.json();
          } catch (e) {
            console.error("[Phone3D] Error parsing error response:", e);
            errorData = { error: "Failed to confirm transaction" };
          }
          
          console.error("[Phone3D] Confirmation failed:", errorData);
          toast.dismiss(purchaseToast);
          toast.error(errorData.error || "Failed to confirm token purchase");
          
          // Check if the error is related to transaction details extraction
          if (errorData.error?.includes("extract transaction details") || 
              errorData.error?.includes("Could not extract") ||
              errorData.error?.includes("Transaction format is invalid")) {
            console.log("[Phone3D] Transaction verification issue detected");
            toast.error("Transaction confirmed on blockchain, but metadata could not be read. Please contact support with your transaction ID.");
            
            // Still consider the purchase successful for the user
            // since payment was sent, but system couldn't read the details
            setTransactionId(signature);
            setIsPurchaseComplete(true);
            
            // Notify the user about what happened
            setTimeout(() => {
              toast.success("Your payment was sent successfully! Save your transaction ID and contact support to confirm token delivery.");
            }, 1000);
            
            return; // Exit error flow
          }
          
          throw new Error(errorData.error || "Failed to confirm token purchase");
        }
      
        const confirmData = await confirmResponse.json();

        // Check if we received a token transaction to sign
        if (confirmData.tokenTransaction && confirmData.tokenTransaction.serializedTransaction) {
          toast.loading("Please sign the token receipt transaction...", { id: purchaseToast });
          
          // Process the token transaction (LSHARK tokens being sent to user)
          const tokenTxBuffer = Buffer.from(confirmData.tokenTransaction.serializedTransaction, 'base64');
          const tokenTransaction = Transaction.from(tokenTxBuffer);
          
          // Update the blockhash
          const latestTokenBlockhash = await robustConnection.getLatestBlockhash('confirmed');
          tokenTransaction.recentBlockhash = latestTokenBlockhash.blockhash;
          tokenTransaction.feePayer = publicKey;
          
          let tokenTxSignature;
          
          // Check if the connected wallet is Phantom and use direct method for token transaction
          if ("solana" in window && window.solana?.isPhantom) {
            console.log("[Phone3D] Detected Phantom wallet, using direct signAndSendTransaction for token transaction...");
            const phantomProvider = window.solana;
            
            // Use Phantom's signAndSendTransaction directly
            const { signature: phantomTokenSignature } = await phantomProvider.signAndSendTransaction(tokenTransaction, {
              skipPreflight: false, // Verify transaction before sending
              preflightCommitment: 'confirmed', // Confirmation level
              maxRetries: 3, // Retry attempts
            });
            
            tokenTxSignature = phantomTokenSignature;
            console.log(`[Phone3D] Token transaction sent via Phantom direct method with signature: ${tokenTxSignature}`);
          } else {
            // Fallback to wallet adapter's sendTransaction for non-Phantom wallets
            console.log("[Phone3D] Using wallet adapter sendTransaction for token transaction...");
            tokenTxSignature = await robustConnection.sendTransaction(tokenTransaction, {
              publicKey,
              sendTransaction
            });
            
            console.log(`[Phone3D] Token transaction sent via wallet adapter with signature: ${tokenTxSignature}`);
          }
          
          // Wait for token transaction confirmation
          await robustConnection.confirmTransaction({
            signature: tokenTxSignature,
            blockhash: tokenTransaction.recentBlockhash!,
            lastValidBlockHeight: latestTokenBlockhash.lastValidBlockHeight,
          }, 'confirmed');
          
          console.log("[Phone3D] Token transaction confirmed");
        }

        // Purchase successful
        console.log("[Phone3D] Purchase fully completed!");
        toast.dismiss(purchaseToast);
        toast.success("Purchase successful! You received your tokens.");
        setTransactionId(signature);
        setIsPurchaseComplete(true);

        // Update localStorage with new token count
        try {
          const currentTokens = Number(localStorage.getItem('userTokens') || '0');
          const newTotal = currentTokens + finalTokenAmount;
          localStorage.setItem('userTokens', newTotal.toString());
        } catch (storageError) {
          console.error("Failed to update token count in localStorage:", storageError);
        }
        
        // Execute callback to update tokens in the user interface
        if (onPurchaseComplete) {
          console.log("[Phone3D] Calling onPurchaseComplete to update token count");
          await onPurchaseComplete(true);
        }
      } catch (confirmError) {
        console.error("[Phone3D] Error in confirmation process:", confirmError);
        toast.dismiss(purchaseToast);
        toast.error("Payment processed, but there was an issue delivering tokens. Please contact support.");
        throw confirmError;
      }

    } catch (error) {
      console.error("[Phone3D] Error purchasing tokens:", error);
      // Make sure loading toast is dismissed if it's still showing
      toast.dismiss(purchaseToast);
      
      // Improved error handling with better message formatting
      const err = error as ExtendedError;
      if (err.message) {
        let errorMessage = err.message;
        
        // Check for blockchain error object
        if (errorMessage.includes("[object Object]")) {
          errorMessage = "Transaction failed on blockchain. Please check your balance and try again.";
        }
        
        toast.error(errorMessage);
      } else {
        toast.error("An unexpected error occurred during purchase. Please try again later.");
      }
    } finally {
      setIsProcessing(false);
    }
  }, [
    walletConnected, 
    publicKey, 
    token, 
    investAmount, 
    selectedCurrency, 
    isWhitelisted, 
    presaleData?.currentPhase?.id, 
    sendTransaction, 
    onPurchaseComplete, 
    calculateTokenAmount, 
    tokenPrice
  ]);

  return (
    <div
      className={`relative w-full max-w-[300px] md:max-w-[330px] lg:max-w-[350px] z-10 ml-auto ${styles.phoneContainer}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Soft blue glow behind the phone */}
      <div className={styles.phoneGlow}></div>

      {/* Bottom shadow */}
      <div className={styles.phoneShadow}></div>

      {/* Ambient light reflection */}
      <div className={styles.phoneReflection}></div>

      {/* Main phone body with 3D rotation and smooth transition */}
      <div
        className={styles.phoneBody}
        style={getBorderClasses()}
      >
        {/* Screen */}
        <div className={styles.phoneScreen}>
          {!walletConnected ? (
            // Wallet Not Connected View
            <div className={styles.phoneContent}>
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
                className={`w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold disabled:opacity-70 ${styles.buttonPrimary}`}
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
          ) : walletConnected && isAuthenticated && !initialChecksDone ? (
            // NEW: Loading state for initial checks
            <div className={styles.phoneContent}>
              <div className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-500/20 mx-auto flex items-center justify-center mb-2">
                  <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
                </div>
                <h2 className="text-base text-white font-bold mb-1 whitespace-nowrap">Loading Data</h2>
                <p className="text-white/70 text-xs mb-4 whitespace-normal px-4">
                  Verifying your wallet status. Please wait a moment...
                </p>
                
                <div 
                  className="bg-red-500/20 px-3 py-1 rounded-full cursor-pointer mt-4 inline-block"
                  onClick={toggleWalletConnection}
                >
                  <p className="text-white text-xs font-bold whitespace-nowrap">Disconnect</p>
                </div>
              </div>
            </div>
          ) : isAuthenticated && !isWhitelisted ? (
            // Not Whitelisted View
            <div className={styles.phoneContent}>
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
                className={`w-full py-3 rounded-[12px] bg-indigo-600 text-white text-sm font-bold flex items-center justify-center ${styles.buttonDiscord}`}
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
                  discord.gg/lshark
                </span>
              </div>
            </div>
          ) : isWhitelisted && isPurchaseComplete ? (
            // Purchase Complete View (only shows if on whitelist)
            <div className={styles.phoneContent}>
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
                className={`w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold ${styles.buttonPrimary}`}
                onClick={() => setIsPurchaseComplete(false)}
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
            <div className={styles.phoneContent}>
              {/* Header */}
              <div className="w-full flex justify-between items-center">
                <div className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full">
                  <p className="text-white text-xs font-bold whitespace-nowrap">PHASE {currentPhase}</p>
                </div>
                <div 
                  className={`${styles.disconnectButton} bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full cursor-pointer`}
                  onClick={toggleWalletConnection}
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
                    <span className="whitespace-nowrap">Est. price:</span>
                    <span className="text-white whitespace-nowrap">${potentialValue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span className="whitespace-nowrap">Exp. projection:</span>
                    <span className="text-green-400 whitespace-nowrap">+{potentialROI}%</span>
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <button 
                className={`w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold disabled:opacity-70 ${styles.buttonPrimary}`}
                onClick={handlePurchase}
                disabled={isProcessing || tokensToPurchase < 1000}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center">
                    <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                    <span className="whitespace-nowrap">Processing...</span>
                  </div>
                ) : tokensToPurchase < 1000 ? (
                  <span className="whitespace-nowrap">Minimum 1,000 tokens</span>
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
            <div className={styles.phoneContent}>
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
        <div className={styles.phoneSpeaker}></div>

        {/* Glass light reflection */}
        <div className={styles.phoneGlassReflection}></div>

        {/* Side button */}
        <div className={styles.phoneSideButton}></div>

        {/* Volume buttons */}
        <div className={styles.phoneVolumeUp}></div>
        <div className={styles.phoneVolumeDown}></div>
      </div>
    </div>
  );
}