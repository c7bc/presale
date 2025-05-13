import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Wallet,
  AlertCircle,
  Check,
  Info,
  Loader2,
  RefreshCw,
  ExternalLink,
  ArrowRightLeft, // Import icon for switching
} from "lucide-react";
import BorderedRectangleSVG from "./BorderedRectangleSVG";
import { useWallet } from "@solana/wallet-adapter-react";
import { Transaction } from "@solana/web3.js";
import { useAuth } from "../hooks/useAuth";
import { PresaleData } from "@/hooks/usePresaleData";
import toast from "react-hot-toast"; // Import toast notifications
import { robustConnection } from "../utils/connectionConfig"; // Import robustConnection

// Interface para o status de whitelist
interface WhitelistStatus {
  verified: boolean;
  message: string;
}

interface TokenCTAProps {
  presaleData: PresaleData;
  isAuthenticated?: boolean;
  userTokens?: number;
  whitelistStatus: WhitelistStatus | null;
  isLoadingWhitelist?: boolean;
  checkWhitelistStatus?: () => Promise<WhitelistStatus | null>;
  onPurchaseComplete?: (forceRefresh?: boolean) => Promise<void>;
  initialChecksDone?: boolean; // Nova propriedade para corrigir loading infinito
}

export default function TokenCTA({
  presaleData,
  isAuthenticated = false,
  whitelistStatus,
  isLoadingWhitelist = false,
  checkWhitelistStatus,
  onPurchaseComplete,
  initialChecksDone = false, // Valor padrão para a nova propriedade
}: TokenCTAProps) {
  // Wallet connection
  const { wallet, publicKey, disconnect, connect, sendTransaction } =
    useWallet();
  const { authenticate, token } = useAuth();
  const [connected, setConnected] = useState(false);
  const [, setWalletAddress] = useState("");

  // Payment states
  const [paymentCurrency, setPaymentCurrency] = useState("SOL");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPurchaseComplete, setIsPurchaseComplete] = useState(false);
  const [transactionId, setTransactionId] = useState("");

  // NEW: Local state for whitelist status to avoid waiting for parent props
  const [localWhitelistStatus, setLocalWhitelistStatus] =
    useState<WhitelistStatus | null>(whitelistStatus);
  const [isVerifyingLocally, setIsVerifyingLocally] = useState(false);
  const [userTokensLocal, setUserTokensLocal] = useState<number>(0);

  // Status da whitelist - prioriza estado local, depois props
  const isWhitelisted =
    isAuthenticated &&
    (localWhitelistStatus?.verified === true ||
      whitelistStatus?.verified === true);
  const [isVerifying, setIsVerifying] = useState(false);

  // Mecanismo de backup para evitar loading infinito
  const [internalChecksDone, setInternalChecksDone] = useState(false);

  // NEW: Direct API call functions for whitelist and user status
  const verifyWhitelistDirectly = useCallback(async () => {
    if (!token || !isAuthenticated) {
      console.log(
        "[TokenCTA] No token or not authenticated, can't verify whitelist"
      );
      return null;
    }

    setIsVerifyingLocally(true);
    console.log("[TokenCTA] Directly verifying whitelist status");

    try {
      const response = await fetch("/api/presale/whitelist-verification", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Whitelist verification failed: ${response.status}`);
      }

      const data = await response.json();
      console.log("[TokenCTA] Direct whitelist verification result:", data);
      setLocalWhitelistStatus(data);
      return data;
    } catch (error) {
      console.error("[TokenCTA] Direct whitelist verification error:", error);
      return null;
    } finally {
      setIsVerifyingLocally(false);
    }
  }, [token, isAuthenticated]);

  // NEW: Fetch user status directly
  const fetchUserStatusDirectly = useCallback(async () => {
    if (!token || !isAuthenticated) {
      console.log(
        "[TokenCTA] No token or not authenticated, can't fetch user status"
      );
      return null;
    }

    console.log("[TokenCTA] Directly fetching user status");

    try {
      const response = await fetch("/api/presale/user-status", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`User status fetch failed: ${response.status}`);
      }

      const data = await response.json();
      console.log("[TokenCTA] Direct user status result:", data);

      // Store tokens in localStorage and component state
      if (data.totalTokens !== undefined) {
        setUserTokensLocal(data.totalTokens);
        try {
          localStorage.setItem("userTokens", data.totalTokens.toString());
        } catch (e) {
          console.error("Failed to update localStorage with token count", e);
        }
      }

      return data;
    } catch (error) {
      console.error("[TokenCTA] Direct user status fetch error:", error);
      return null;
    }
  }, [token, isAuthenticated]);

  // Verifica se o estado de autenticação está estável e força concluir as verificações após um tempo
  useEffect(() => {
    if (isAuthenticated && !internalChecksDone) {
      const timer = setTimeout(() => {
        console.log("[TokenCTA] Forcing internal checks done after timeout");
        setInternalChecksDone(true);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, internalChecksDone]);

  // NEW: Trigger direct API calls when wallet connects
  useEffect(() => {
    if (publicKey) {
      setConnected(true);

      // If authenticated but not checked yet, perform direct API calls
      if (isAuthenticated && token && !localWhitelistStatus) {
        console.log(
          "[TokenCTA] Wallet connected and authenticated, performing direct API calls"
        );

        // Execute both checks in parallel
        Promise.all([
          verifyWhitelistDirectly(),
          fetchUserStatusDirectly(),
        ]).then(([whitelistData, userData]) => {
          console.log("[TokenCTA] All direct API calls completed", {
            whitelistData,
            userData,
          });
          // Force set internal checks done to exit loading state
          setInternalChecksDone(true);
        });
      }
    } else {
      setConnected(false);
      setLocalWhitelistStatus(null); // Reset local whitelist status when wallet disconnects
    }
  }, [
    publicKey,
    isAuthenticated,
    token,
    verifyWhitelistDirectly,
    fetchUserStatusDirectly,
    localWhitelistStatus,
  ]);

  // Update local whitelist status when prop changes
  useEffect(() => {
    if (
      whitelistStatus &&
      (!localWhitelistStatus ||
        whitelistStatus.verified !== localWhitelistStatus.verified)
    ) {
      setLocalWhitelistStatus(whitelistStatus);
    }
  }, [whitelistStatus, localWhitelistStatus]);

  // Pricing data - use data from presaleData prop
  const [tokenPrices, setTokenPrices] = useState({
    SOL: presaleData?.tokenPrices?.SOL || 250.75,
    USDT: presaleData?.tokenPrices?.USDT || 1,
    USDC: presaleData?.tokenPrices?.USDC || 1,
    lastUpdated:
      presaleData?.tokenPrices?.lastUpdated || new Date().toISOString(),
  });
  const currentPrice = presaleData?.currentPhase?.token_price || 0.01; // Current token price in USD

  // Token Purchase states
  const [tokenAmount, setTokenAmount] = useState(1000); // Changed default to 1000
  const [currencyAmount, setCurrencyAmount] = useState(0); // State for currency input
  const [inputMode, setInputMode] = useState<"token" | "currency">("token"); // State for input mode

  // State for presale phases - initialize with data from API if available
  const [phases, setPhases] = useState(() => {
    if (presaleData?.allPhases && presaleData.allPhases.length > 0) {
      return presaleData.allPhases.map((phase) => {
        // Map API data structure to component's expected structure
        return {
          phase: phase.phase_number,
          price: `$${phase.token_price}`,
          totalTokens: phase.allocation_amount,
          soldTokens: phase.tokens_sold,
          status: phase.is_active ? "active" : "upcoming",
          nextPrice:
            phase.phase_number < presaleData.allPhases.length
              ? `$${presaleData.allPhases[phase.phase_number].token_price}`
              : "$0.050+",
          potentialROI: calculatePotentialROI(phase.token_price),
          name: phase.name,
          description: phase.description,
          id: phase.id,
        };
      });
    } else {
      // Fallback to default phases if no API data
      return [
        {
          phase: 1,
          price: "$0.01",
          totalTokens: 40000000,
          soldTokens: 13200000,
          status: "active",
          nextPrice: "$0.10",
          potentialROI: "10x",
          id: "phase1",
          name: "Seed Round",
          description: "Early supporters round",
        },
        {
          phase: 2,
          price: "$0.10",
          totalTokens: 50000000,
          soldTokens: 0,
          status: "upcoming",
          nextPrice: "$0.50",
          potentialROI: "5x",
          id: "phase2",
          name: "Private Sale",
          description: "Private allocation round",
        },
        {
          phase: 3,
          price: "$0.50",
          totalTokens: 60000000,
          soldTokens: 0,
          status: "upcoming",
          nextPrice: "$1.00+",
          potentialROI: "2x+",
          id: "phase3",
          name: "Public Sale",
          description: "Final presale round",
        },
      ];
    }
  });

  // NEW: Reset purchase state when authentication or whitelist status changes
  useEffect(() => {
    // Reset purchase state when authentication or whitelist status changes
    if (!isAuthenticated || !isWhitelisted) {
      setIsPurchaseComplete(false);
    }
  }, [isAuthenticated, isWhitelisted]);

  // Helper function to calculate Expected Price At Launch based on token price
  function calculatePotentialROI(tokenPrice: number): string {
    const estimatedLaunchPrice = 0.5; // Estimated price at launch
    const roi = estimatedLaunchPrice / tokenPrice;

    if (roi >= 10) return `${Math.floor(roi)}x`;
    return `${roi.toFixed(1)}x`;
  }

  // Update phases when presaleData changes
  useEffect(() => {
    if (presaleData?.allPhases && presaleData.allPhases.length > 0) {
      setPhases(
        presaleData.allPhases.map((phase) => {
          // Find next phase price
          const nextPhaseIndex = presaleData.allPhases.findIndex(
            (p) => p.phase_number === phase.phase_number + 1
          );
          const nextPrice =
            nextPhaseIndex >= 0
              ? `$${presaleData.allPhases[nextPhaseIndex].token_price}`
              : "$1.00+";

          return {
            phase: phase.phase_number,
            price: `$${phase.token_price}`,
            totalTokens: phase.allocation_amount,
            soldTokens: phase.tokens_sold,
            status: phase.is_active
              ? "active"
              : phase.tokens_sold >= phase.allocation_amount
              ? "completed"
              : "upcoming",
            nextPrice: nextPrice,
            potentialROI: calculatePotentialROI(phase.token_price),
            name: phase.name,
            description: phase.description,
            id: phase.id,
          };
        })
      );
    }
  }, [presaleData]);

  // Update token prices when presaleData changes
  useEffect(() => {
    if (presaleData?.tokenPrices) {
      setTokenPrices({
        SOL: presaleData.tokenPrices.SOL || tokenPrices.SOL,
        USDT: presaleData.tokenPrices.USDT || tokenPrices.USDT,
        USDC: presaleData.tokenPrices.USDC || tokenPrices.USDC,
        lastUpdated:
          presaleData.tokenPrices.lastUpdated || tokenPrices.lastUpdated,
      });
    }
  }, [
    presaleData,
    tokenPrices.SOL,
    tokenPrices.USDC,
    tokenPrices.USDT,
    tokenPrices.lastUpdated,
  ]);

  // Simulate token sales increasing over time (only if not using real API data)
  useEffect(() => {
    // Skip simulation if we're using real API data
    if (presaleData?.allPhases && presaleData.allPhases.length > 0) {
      return;
    }

    const incrementSoldTokens = () => {
      setPhases((prevPhases) => {
        const updatedPhases = [...prevPhases];
        const activePhaseIndex = updatedPhases.findIndex(
          (p) => p.status === "active"
        );

        if (activePhaseIndex !== -1) {
          const randomIncrement = Math.floor(Math.random() * 9000) + 1000; // Random between 1000-10000
          const activePhase = updatedPhases[activePhaseIndex];

          // Increment sold tokens
          let newSoldTokens = activePhase.soldTokens + randomIncrement;

          // Check if phase is completed
          if (newSoldTokens >= activePhase.totalTokens) {
            newSoldTokens = activePhase.totalTokens;
            updatedPhases[activePhaseIndex].status = "completed";

            // Activate next phase if available
            if (activePhaseIndex < updatedPhases.length - 1) {
              updatedPhases[activePhaseIndex + 1].status = "active";
            }
          }

          updatedPhases[activePhaseIndex].soldTokens = newSoldTokens;
        }

        return updatedPhases;
      });
    };

    // Increment every hour in real-world, but every 30 seconds for demo
    const intervalId = setInterval(incrementSoldTokens, 30000);

    // Fetch initial token prices if not already available from presaleData
    const fetchTokenPrices = async () => {
      try {
        // Only fetch if we don't have current data
        if (!presaleData?.tokenPrices) {
          const response = await fetch("/api/presale/status");
          if (response.ok) {
            const data = await response.json();
            setTokenPrices(data.tokenPrices);
          }
        }
      } catch (error) {
        console.error("Failed to fetch token prices:", error);
      }
    };

    fetchTokenPrices();

    return () => clearInterval(intervalId);
  }, [presaleData]);

  // Format wallet address
  useEffect(() => {
    if (publicKey) {
      setConnected(true);
      const address = publicKey.toString();
      setWalletAddress(
        `${address.substring(0, 4)}...${address.substring(address.length - 4)}`
      );
    } else {
      setConnected(false);
      setWalletAddress("");
    }
  }, [publicKey]);

  // Find current active phase
  const activePhase = phases.find((phase) => phase.status === "active");
  const activePhaseId = activePhase?.id || presaleData?.currentPhase?.id;

  // Calculate payment amounts based on input mode
  const paymentAmount = useMemo(() => {
    if (inputMode === "token") {
      const totalCost = tokenAmount * currentPrice; // Cost in USD
      switch (paymentCurrency) {
        case "SOL":
          return totalCost / tokenPrices.SOL;
        case "USDT":
        case "USDC":
          return totalCost; // 1:1 with USD
        default:
          return totalCost / tokenPrices.SOL;
      }
    } else {
      // inputMode === 'currency'
      return currencyAmount; // The amount entered by the user
    }
  }, [
    inputMode,
    tokenAmount,
    currencyAmount,
    currentPrice,
    paymentCurrency,
    tokenPrices,
  ]);

  // Calculate token amount based on currency input
  const calculatedTokenAmount = useMemo(() => {
    if (inputMode === "currency") {
      let costInUSD: number;
      switch (paymentCurrency) {
        case "SOL":
          costInUSD = currencyAmount * tokenPrices.SOL;
          break;
        case "USDT":
        case "USDC":
          costInUSD = currencyAmount;
          break;
        default:
          costInUSD = currencyAmount * tokenPrices.SOL;
      }
      return Math.floor(costInUSD / currentPrice); // Use floor to avoid fractional tokens
    } else {
      // inputMode === 'token'
      return tokenAmount; // The amount entered by the user
    }
  }, [
    inputMode,
    currencyAmount,
    tokenAmount,
    currentPrice,
    paymentCurrency,
    tokenPrices,
  ]);

  // Update the other input when one changes
  useEffect(() => {
    if (inputMode === "token") {
      const totalCost = tokenAmount * currentPrice;
      let newCurrencyAmount: number;
      switch (paymentCurrency) {
        case "SOL":
          newCurrencyAmount = totalCost / tokenPrices.SOL;
          break;
        case "USDT":
        case "USDC":
          newCurrencyAmount = totalCost;
          break;
        default:
          newCurrencyAmount = totalCost / tokenPrices.SOL;
      }
      // Format currency amount based on currency type
      const formattedAmount =
        paymentCurrency === "SOL"
          ? parseFloat(newCurrencyAmount.toFixed(4))
          : parseFloat(newCurrencyAmount.toFixed(2));
      setCurrencyAmount(formattedAmount);
    } else {
      // inputMode === 'currency'
      let costInUSD: number;
      switch (paymentCurrency) {
        case "SOL":
          costInUSD = currencyAmount * tokenPrices.SOL;
          break;
        case "USDT":
        case "USDC":
          costInUSD = currencyAmount;
          break;
        default:
          costInUSD = currencyAmount * tokenPrices.SOL;
      }
      const newTokenAmount = Math.floor(costInUSD / currentPrice);
      // Prevent setting tokenAmount below minimum if currencyAmount is too low
      setTokenAmount(Math.max(1000, newTokenAmount));
    }
  }, [
    inputMode,
    tokenAmount,
    currencyAmount,
    currentPrice,
    paymentCurrency,
    tokenPrices.SOL,
  ]);

  // Potential value calculations (using the effective token amount)
  const effectiveTokenAmount =
    inputMode === "token" ? tokenAmount : calculatedTokenAmount;
  const potentialValue = effectiveTokenAmount * 0.5; // Estimated value at launch
  const potentialROI =
    (potentialValue / (effectiveTokenAmount * currentPrice) - 1) * 100;

  const handleConnectWallet = async () => {
    if (connected && publicKey) {
      await disconnect();
      toast.success("Wallet disconnected");
    } else if (wallet) {
      try {
        await connect();
        await authenticate();
        toast.success("Wallet connected successfully");
      } catch (error) {
        console.error("Error connecting wallet:", error);
        toast.error("Error connecting wallet");
      }
    } else {
      // Show wallet selection modal
      document
        .querySelector(".wallet-adapter-button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  };

  // Função para verificar novamente o status da whitelist
  const handleVerifyWhitelist = async () => {
    if (!checkWhitelistStatus) {
      console.error("checkWhitelistStatus function not provided");
      toast.error("Verification function not available");
      return;
    }

    setIsVerifying(true);
    const verifyToast = toast.loading("Checking whitelist status...");

    try {
      await checkWhitelistStatus();
      toast.success("Verification status updated", { id: verifyToast });
    } catch (error) {
      console.error("Error checking whitelist status:", error);
      toast.error("Failed to check verification status", { id: verifyToast });
    } finally {
      setIsVerifying(false);
    }
  };

  // Function to handle token purchase - UPDATED
  const handlePurchase = useCallback(async () => {
    if (!connected || !publicKey) {
      toast.error("Wallet not connected");
      return;
    }

    if (!token) {
      toast.error("Authentication token missing");
      return;
    }

    // Use the effective token amount for validation and purchase
    const finalTokenAmount =
      inputMode === "token" ? tokenAmount : calculatedTokenAmount;

    if (finalTokenAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }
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
      console.log(
        `[TokenCTA] Requesting transaction from backend for ${finalTokenAmount} tokens with ${paymentCurrency} (Payment Amount: ${paymentAmount})`
      );

      const purchaseResponse = await fetch("/api/presale/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          phaseId: activePhaseId,
          paymentCurrency: paymentCurrency,
          paymentAmount: paymentAmount, // Send the calculated or entered payment amount
          paymentTxId: "pending",
          amount: finalTokenAmount, // Send the final token amount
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
      const { serializedTransaction: base64Transaction, lastValidBlockHeight } =
        purchaseData;

      if (!base64Transaction) {
        toast.dismiss(purchaseToast);
        toast.error("No transaction received from server");
        throw new Error("No transaction received from server");
      }

      // Step 2: Deserialize transaction
      console.log("[TokenCTA] Deserializing transaction...");
      const transactionBuffer = Buffer.from(base64Transaction, "base64");
      const transaction = Transaction.from(transactionBuffer);

      // Step 3: Get latest blockhash using robustConnection
      try {
        console.log(
          "[TokenCTA] Getting latest blockhash using robustConnection..."
        );
        const latestBlockhash = await robustConnection.getLatestBlockhash(
          "confirmed"
        );
        transaction.recentBlockhash = latestBlockhash.blockhash;
        transaction.feePayer = publicKey;
      } catch (error) {
        console.error("[TokenCTA] Error getting blockhash:", error);
        toast.dismiss(purchaseToast);
        toast.error("Failed to get latest blockhash. Please try again.");
        throw new Error("Failed to get latest blockhash. Please try again.");
      }

      // Step 4: Send transaction via robustConnection or directly via Phantom
      let signature;
      try {
        toast.loading("Please sign the payment transaction...", {
          id: purchaseToast,
        });
        console.log("[TokenCTA] Preparing to send transaction...");

        // Check if the connected wallet is Phantom and use direct method
        if ("solana" in window && window.solana?.isPhantom) {
          console.log(
            "[TokenCTA] Detected Phantom wallet, using direct signAndSendTransaction..."
          );
          const phantomProvider = window.solana;

          // Ensure the Phantom provider is connected
          if (!phantomProvider.isConnected) {
            await phantomProvider.connect();
          }

          // Use Phantom's signAndSendTransaction directly
          const { signature: phantomSignature } =
            await phantomProvider.signAndSendTransaction(transaction, {
              skipPreflight: false, // Verify transaction before sending
              preflightCommitment: "confirmed", // Confirmation level
              maxRetries: 3, // Retry attempts
            });
          signature = phantomSignature;
          console.log(
            `[TokenCTA] Transaction sent via Phantom direct method with signature: ${signature}`
          );
        } else {
          // Fallback to wallet adapter's sendTransaction for non-Phantom wallets
          console.log(
            "[TokenCTA] Using wallet adapter sendTransaction for non-Phantom wallet..."
          );
          signature = await robustConnection.sendTransaction(transaction, {
            publicKey,
            sendTransaction,
          });
          console.log(
            `[TokenCTA] Transaction sent via wallet adapter with signature: ${signature}`
          );
        }

        toast.loading("Processing payment transaction...", {
          id: purchaseToast,
        });
      } catch (error) {
        console.error("[TokenCTA] Error sending transaction:", error);

        toast.dismiss(purchaseToast);

        // Provide clear error messages based on the error type
        if (error instanceof Error) {
          if (error.message.includes("Transaction simulation failed")) {
            if (paymentCurrency === "SOL") {
              toast.error("Insufficient SOL balance for this purchase");
            } else {
              toast.error(
                `Insufficient ${paymentCurrency} balance for this purchase`
              );
            }
          } else if (error.message.includes("User rejected")) {
            toast.error("Transaction was rejected by user");
          } else {
            toast.error(error.message || "Failed to send transaction");
          }
        } else {
          toast.error("Failed to send transaction");
        }
        throw error; // Rethrow to halt execution
      }

      // Step 5: Wait for transaction confirmation
      try {
        console.log("[TokenCTA] Waiting for transaction confirmation...");
        const confirmation = await robustConnection.confirmTransaction(
          {
            signature,
            blockhash: transaction.recentBlockhash!,
            lastValidBlockHeight: lastValidBlockHeight,
          },
          "confirmed"
        );

        if (confirmation?.value?.err) {
          toast.dismiss(purchaseToast);
          toast.error(
            `Transaction failed on blockchain: ${JSON.stringify(
              confirmation.value.err
            )}`
          );
          throw new Error(
            `Transaction failed on blockchain: ${JSON.stringify(
              confirmation.value.err
            )}`
          );
        }

        toast.loading("Payment confirmed! Processing tokens...", {
          id: purchaseToast,
        });
      } catch (error) {
        console.error("[TokenCTA] Transaction confirmation error:", error);
        toast.dismiss(purchaseToast);
        toast.error(
          "Transaction confirmation failed. Please check your wallet for details."
        );
        throw error;
      }

      try {
        console.log("[TokenCTA] Confirming transaction with backend...");

        // Armazenar o token para evitar problemas de sincronização
        const authToken = token;

        const confirmResponse = await fetch("/api/presale/confirm-purchase", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${authToken}`,
          },
          body: JSON.stringify({
            txId: signature,
            transactionSignature: signature,
            phaseId: activePhaseId,
            token: authToken,
            tokenAmount: finalTokenAmount, // Use final token amount
            paymentAmount: paymentAmount, // Use calculated/entered payment amount
            paymentCurrency: paymentCurrency,
          }),
        });

        if (!confirmResponse.ok) {
          let errorData;
          try {
            errorData = await confirmResponse.json();
          } catch (e) {
            console.error("[TokenCTA] Error parsing error response:", e);
            errorData = { error: "Failed to confirm transaction" };
          }

          console.error("[TokenCTA] Confirmation failed:", errorData);
          toast.dismiss(purchaseToast);
          toast.error(errorData.error || "Failed to confirm token purchase");

          // Verificar se o erro está relacionado à extração de detalhes da transação
          if (
            errorData.error?.includes("extract transaction details") ||
            errorData.error?.includes("Could not extract") ||
            errorData.error?.includes("Transaction format is invalid")
          ) {
            console.log("[TokenCTA] Transaction verification issue detected");
            toast.error(
              "Transaction confirmed on blockchain, but metadata could not be read. Please contact support with your transaction ID."
            );

            // Ainda assim, considerar a compra como bem-sucedida para o usuário
            // já que o pagamento foi enviado, mas o sistema não conseguiu ler os detalhes
            setTransactionId(signature);
            setIsPurchaseComplete(true);

            // Notificar o usuário sobre o que aconteceu
            setTimeout(() => {
              toast.success(
                "Your payment was sent successfully! Save your transaction ID and contact support to confirm token delivery."
              );
            }, 1000);

            return; // Sair do fluxo de erro
          }

          throw new Error(
            errorData.error || "Failed to confirm token purchase"
          );
        }

        // Resto do código permanece o mesmo...
        const confirmData = await confirmResponse.json();

        // Check if we received a token transaction to sign
        if (
          confirmData.tokenTransaction &&
          confirmData.tokenTransaction.serializedTransaction
        ) {
          toast.loading("Please sign the token receipt transaction...", {
            id: purchaseToast,
          });

          // Process the token transaction (LSHARK tokens being sent to user)
          const tokenTxBuffer = Buffer.from(
            confirmData.tokenTransaction.serializedTransaction,
            "base64"
          );
          const tokenTransaction = Transaction.from(tokenTxBuffer);

          // Update the blockhash
          const latestTokenBlockhash =
            await robustConnection.getLatestBlockhash("confirmed");
          tokenTransaction.recentBlockhash = latestTokenBlockhash.blockhash;
          tokenTransaction.feePayer = publicKey;

          let tokenTxSignature;

          // Check if the connected wallet is Phantom and use direct method for token transaction
          if ("solana" in window && window.solana?.isPhantom) {
            console.log(
              "[TokenCTA] Detected Phantom wallet, using direct signAndSendTransaction for token transaction..."
            );
            const phantomProvider = window.solana;

            // Use Phantom's signAndSendTransaction directly
            const { signature: phantomTokenSignature } =
              await phantomProvider.signAndSendTransaction(tokenTransaction, {
                skipPreflight: false,
                preflightCommitment: "confirmed",
                maxRetries: 3,
              });

            tokenTxSignature = phantomTokenSignature;
            console.log(
              `[TokenCTA] Token transaction sent via Phantom direct method with signature: ${tokenTxSignature}`
            );
          } else {
            // Fallback to wallet adapter's sendTransaction
            tokenTxSignature = await robustConnection.sendTransaction(
              tokenTransaction,
              {
                publicKey,
                sendTransaction,
              }
            );

            console.log(
              `[TokenCTA] Token transaction sent via wallet adapter with signature: ${tokenTxSignature}`
            );
          }

          // Wait for token transaction confirmation
          await robustConnection.confirmTransaction(
            {
              signature: tokenTxSignature,
              blockhash: tokenTransaction.recentBlockhash!,
              lastValidBlockHeight: latestTokenBlockhash.lastValidBlockHeight,
            },
            "confirmed"
          );

          console.log("[TokenCTA] Token transaction confirmed");
        }

        // Purchase successful
        console.log("[TokenCTA] Purchase fully completed!");
        toast.dismiss(purchaseToast);
        toast.success("Purchase successful! You received your tokens.");
        setTransactionId(signature);
        setIsPurchaseComplete(true);

        // Update local phase data to reflect purchase
        setPhases((prevPhases) => {
          const updatedPhases = [...prevPhases];
          const activePhaseIndex = updatedPhases.findIndex(
            (p) => p.status === "active"
          );

          if (activePhaseIndex !== -1) {
            updatedPhases[activePhaseIndex].soldTokens += finalTokenAmount; // Use final token amount

            // Check if phase is completed
            if (
              updatedPhases[activePhaseIndex].soldTokens >=
              updatedPhases[activePhaseIndex].totalTokens
            ) {
              updatedPhases[activePhaseIndex].soldTokens =
                updatedPhases[activePhaseIndex].totalTokens;
              updatedPhases[activePhaseIndex].status = "completed";

              // Activate next phase if available
              if (activePhaseIndex < updatedPhases.length - 1) {
                updatedPhases[activePhaseIndex + 1].status = "active";
              }
            }
          }

          return updatedPhases;
        });

        // Update local storage with new token count
        try {
          const currentTokens = Number(
            localStorage.getItem("userTokens") || "0"
          );
          const newTotal = currentTokens + finalTokenAmount; // Use final token amount
          localStorage.setItem("userTokens", newTotal.toString());
        } catch (storageError) {
          console.error(
            "Failed to update local storage token count:",
            storageError
          );
        }

        // Execute callback to update tokens in the user interface
        if (onPurchaseComplete) {
          console.log(
            "[TokenCTA] Calling onPurchaseComplete to update token count"
          );
          await onPurchaseComplete(true);
        }
      } catch (confirmError) {
        console.error(
          "[TokenCTA] Error in confirmation process:",
          confirmError
        );
        toast.dismiss(purchaseToast);
        toast.error(
          "Payment processed, but there was an issue delivering tokens. Please contact support."
        );
        throw confirmError;
      }
    } catch (error) {
      console.error("[TokenCTA] Error purchasing tokens:", error);
      // Make sure loading toast is dismissed if it's still showing
      toast.dismiss(purchaseToast);

      // FIX: Improved error handling with better message formatting
      if (error instanceof Error) {
        let errorMessage = error.message;

        // Check for blockchain error object
        if (errorMessage.includes("[object Object]")) {
          errorMessage =
            "Transaction failed on blockchain. Please check your balance and try again.";
        }

        // Display meaningful error message without checking isToast (which doesn't exist)
        toast.error(errorMessage);
      } else {
        toast.error(
          "An unexpected error occurred during purchase. Please try again later."
        );
      }
    } finally {
      setIsProcessing(false);
    }
  }, [
    connected,
    publicKey,
    token,
    tokenAmount,
    currencyAmount, // Add currencyAmount dependency
    inputMode, // Add inputMode dependency
    calculatedTokenAmount, // Add calculatedTokenAmount dependency
    paymentCurrency,
    paymentAmount,
    activePhaseId,
    isWhitelisted,
    onPurchaseComplete,
    sendTransaction,
  ]);

  const handleSliderChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const value = parseInt(event.target.value);
    if (!isNaN(value) && value >= 1 && value <= 1000000) {
      setTokenAmount(value);
      setInputMode("token"); // Ensure mode is set to token
    }
  };

  const handleTokenInputChange = (
  event: React.ChangeEvent<HTMLInputElement>
): void => {
  const value = parseInt(event.target.value);
  if (!isNaN(value) && value >= 1000 && value <= 1000000) {
    setTokenAmount(value);
    setInputMode('token'); // Ensure mode is set to token
  } else if (event.target.value === '') {
    setTokenAmount(1000); // Set to minimum instead of 0
    setInputMode('token');
  }
};

  const handleCurrencyInputChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    const value = parseFloat(event.target.value);
    if (!isNaN(value) && value >= 0) {
      setCurrencyAmount(value);
      setInputMode("currency"); // Ensure mode is set to currency
    } else if (event.target.value === "") {
      setCurrencyAmount(0); // Allow clearing the input
      setInputMode("currency");
    }
  };

  // Function to toggle input mode
  const toggleInputMode = () => {
    setInputMode((prevMode) => (prevMode === "token" ? "currency" : "token"));
  };

  // Function to generate width classes based on percentage
  const getProgressWidth = (soldTokens: number, totalTokens: number) => {
    const percentage = (soldTokens / totalTokens) * 100;

    // Map percentage to Tailwind width classes
    if (percentage <= 0) return "w-0";
    if (percentage <= 10) return "w-[10%]";
    if (percentage <= 20) return "w-[20%]";
    if (percentage <= 25) return "w-1/4";
    if (percentage <= 30) return "w-[30%]";
    if (percentage <= 40) return "w-[40%]";
    if (percentage <= 50) return "w-1/2";
    if (percentage <= 60) return "w-[60%]";
    if (percentage <= 70) return "w-[70%]";
    if (percentage <= 75) return "w-3/4";
    if (percentage <= 80) return "w-[80%]";
    if (percentage <= 90) return "w-[90%]";
    return "w-full";
  };

  const renderPurchaseInterface = () => {
    if (!connected) {
      return (
        <div className="flex flex-col justify-center items-center h-[400px] md:h-[500px]">
          <div className="w-16 md:w-20 h-16 md:h-20 mb-4 md:mb-6 bg-[rgba(0,77,244,0.2)] rounded-full flex items-center justify-center">
            <Wallet className="w-8 md:w-10 h-8 md:w-10 text-[#26DDFF]" />
          </div>
          <p className="mb-6 text-white/80 text-center text-sm sm:text-base">
            Connect your wallet to purchase $SHARK tokens
          </p>
          <button
            onClick={handleConnectWallet}
            className="flex items-center justify-center px-5 md:px-6 py-2.5 md:py-3 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold"
          >
            <Wallet className="w-4 h-4 mr-2" />
            <span>Connect Wallet</span>
          </button>
        </div>
      );
    }

    // NOVO: Estado de carregamento inicial quando o usuário está autenticado mas as verificações iniciais não foram concluídas
    if (connected && isAuthenticated && !initialChecksDone) {
      return (
        <div className="flex flex-col justify-center items-center h-[400px] md:h-[500px]">
          <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
            <Loader2 className="w-6 md:w-8 h-6 md:h-8 text-blue-400 animate-spin" />
          </div>
          <p className="mb-6 text-white/80 text-center text-sm sm:text-base">
            Verificando status da sua carteira...
          </p>
          <p className="text-white/60 text-xs text-center">
            Isso pode levar alguns segundos na primeira conexão.
          </p>
          <button
            onClick={handleConnectWallet}
            className="px-4 py-2 bg-red-500/20 text-white text-xs rounded-full mt-4"
          >
            Desconectar Carteira
          </button>
        </div>
      );
    }

    if (isAuthenticated && !isWhitelisted) {
      return (
        <div className="space-y-5 md:space-y-6 py-8">
          <div className="flex items-center justify-center mb-2 md:mb-4">
            <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-[rgba(255,193,7,0.2)] flex items-center justify-center">
              <AlertCircle className="h-6 md:h-8 w-6 md:w-8 text-yellow-400" />
            </div>
          </div>

          <h4 className="text-lg md:text-xl font-bold text-white text-center">
            Whitelist Required
          </h4>

          <div className="bg-[rgba(255,193,7,0.1)] border border-yellow-500/30 rounded-lg p-4 text-white/90 text-sm sm:text-base">
            <p className="mb-3">
              For Exclusive purposes, our first phases are reserved for members
              of our Discord server community.
            </p>
            <p className="mb-3">
              To purchase tokens, you need to verify your wallet through a
              simple process:
            </p>
            <ol className="list-decimal list-inside space-y-2 mb-3">
              <li>Join our Discord server</li>
              <li>Go to the verification channel</li>
              <li>Click the verification button</li>
              <li>Fill the form with your wallet address and confirm</li>
            </ol>
            <p className="text-xs text-white/70 italic">
              The process is anonymous and your wallet address will not be
              visible to other users.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <a
              href="https://discord.gg/lshark"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center px-4 py-3 rounded-[23.5px] bg-[#5865F2] hover:bg-[#4752C4] text-white text-base font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Join Discord
            </a>

            <button
              onClick={handleVerifyWhitelist}
              disabled={isVerifying || isLoadingWhitelist}
              className="flex-1 flex items-center justify-center px-4 py-3 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base font-medium disabled:opacity-70"
            >
              {isVerifying || isLoadingWhitelist ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Verifying...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Verify Again
                </>
              )}
            </button>
          </div>
        </div>
      );
    }

    if (isWhitelisted && isPurchaseComplete) {
      // Use effectiveTokenAmount for display after purchase
      const purchasedTokenAmount =
        inputMode === "token" ? tokenAmount : calculatedTokenAmount;
      return (
        <div className="space-y-4 md:space-y-6">
          <div className="flex items-center justify-center mb-2 md:mb-4">
            <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-[rgba(0,255,128,0.2)] flex items-center justify-center">
              <Check className="h-6 md:h-8 w-6 md:h-8 text-green-400" />
            </div>
          </div>

          <div className="bg-[rgba(0,255,128,0.1)] border border-green-500/30 rounded-lg p-3 md:p-4 text-green-400 text-sm sm:text-base">
            <div className="flex">
              <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0 mt-0.5" />
              <p>
                Your tokens will be available soon. Check your wallet for
                updates.
              </p>
            </div>
          </div>

          <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-lg p-3 md:p-4 space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base">
            <div className="flex justify-between">
              <span className="text-white/60">Transaction ID:</span>
              <span className="font-mono text-xs md:text-sm text-white">
                {transactionId.substring(0, 8)}...
                {transactionId.substring(transactionId.length - 8)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Tokens Purchased:</span>
              <span className="text-white">
                {purchasedTokenAmount.toLocaleString()} $SHARK
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Price Per Token:</span>
              <span className="text-white">${currentPrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Total Paid:</span>
              <span className="text-white">
                {paymentCurrency === "SOL"
                  ? `${paymentAmount.toFixed(4)} SOL`
                  : `${paymentAmount.toFixed(2)} ${paymentCurrency}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Estimated Price:</span>
              <span className="text-[#26DDFF]">
                ${potentialValue.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Expected Projection:</span>
              <span className="text-[#26DDFF]">
                +{potentialROI.toFixed(0)}%
              </span>
            </div>
          </div>

          <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 md:p-4 text-xs sm:text-sm">
            <div className="flex">
              <Info className="h-4 md:h-5 w-4 md:w-5 text-[#26DDFF] mr-2 flex-shrink-0 mt-0.5" />
              <p className="text-white/80">
                Your tokens will be available soon. Check your wallet for
                updates.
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
      );
    }

    if (isWhitelisted) {
      return (
        <div className="space-y-4 md:space-y-6">
          {/* Input Mode Toggle */}
          <div className="flex justify-center items-center gap-2">
            <span
              className={`text-sm ${
                inputMode === "token"
                  ? "text-white font-semibold"
                  : "text-white/60"
              }`}
            >
              Enter $SHARK Amount
            </span>
            <button
              onClick={toggleInputMode}
              className="p-1 rounded-full bg-[rgba(30,90,140,0.5)] hover:bg-[rgba(30,90,140,0.8)] text-white/80"
              aria-label="Switch input mode"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
            <span
              className={`text-sm ${
                inputMode === "currency"
                  ? "text-white font-semibold"
                  : "text-white/60"
              }`}
            >
              Enter {paymentCurrency} Amount
            </span>
          </div>

          {/* Conditional Input Section */}
          {inputMode === "token" ? (
            <div className="space-y-2">
              <div className="flex justify-between">
                <label
                  htmlFor="token-amount"
                  className="text-white/80 text-sm sm:text-base"
                >
                  Number of Tokens ($SHARK)
                </label>
                <span className="text-xs sm:text-sm text-white/60">
                  Min: 1,000 / Max: 1,000,000
                </span>
              </div>
              <input
                type="range"
                id="token-amount-slider"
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
                  id="token-amount-input"
                  value={tokenAmount}
                  onChange={handleTokenInputChange}
                  min="1000"
                  max="1000000"
                  step="1000"
                  className="w-24 sm:w-28 px-2 sm:px-3 py-1.5 sm:py-2 bg-[rgba(30,90,140,0.27)] rounded-lg text-white border border-white/10 text-center"
                  aria-label="Enter token amount"
                />
                <span className="text-white/60 text-xs sm:text-sm">
                  1,000,000
                </span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <label
                htmlFor="currency-amount"
                className="text-white/80 text-sm sm:text-base"
              >
                Amount in {paymentCurrency}
              </label>
              <input
                type="number"
                id="currency-amount"
                value={currencyAmount}
                onChange={handleCurrencyInputChange}
                min="0"
                step={paymentCurrency === "SOL" ? "0.0001" : "0.01"}
                className="w-full px-3 py-2 bg-[rgba(30,90,140,0.27)] rounded-lg text-white border border-white/10"
                aria-label={`Enter amount in ${paymentCurrency}`}
              />
              <p className="text-xs text-white/60 text-right">
                ≈ {calculatedTokenAmount.toLocaleString()} $SHARK
              </p>
            </div>
          )}

          {/* Payment Method */}
          <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-lg p-3 md:p-4 space-y-2">
            <div className="text-sm font-medium text-white mb-2">
              Payment Method
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setPaymentCurrency("SOL")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium ${
                  paymentCurrency === "SOL"
                    ? "bg-[#0194FE] text-white"
                    : "bg-[rgba(30,90,140,0.5)] text-white/70 hover:bg-[rgba(30,90,140,0.8)]"
                }`}
              >
                SOL
              </button>
              <button
                onClick={() => setPaymentCurrency("USDC")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium ${
                  paymentCurrency === "USDC"
                    ? "bg-[#0194FE] text-white"
                    : "bg-[rgba(30,90,140,0.5)] text-white/70 hover:bg-[rgba(30,90,140,0.8)]"
                }`}
              >
                USDC
              </button>
              <button
                onClick={() => setPaymentCurrency("USDT")}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium ${
                  paymentCurrency === "USDT"
                    ? "bg-[#0194FE] text-white"
                    : "bg-[rgba(30,90,140,0.5)] text-white/70 hover:bg-[rgba(30,90,140,0.8)]"
                }`}
              >
                USDT
              </button>
            </div>
          </div>

          {/* Summary Section */}
          <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-lg p-3 md:p-4 space-y-2 md:space-y-3 text-xs sm:text-sm md:text-base">
            <div className="flex justify-between">
              <span className="text-white/60">Price Per Token:</span>
              <span className="text-white">${currentPrice}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Total Cost:</span>
              <span className="text-white">
                {paymentCurrency === "SOL"
                  ? `${paymentAmount.toFixed(4)} SOL`
                  : `${paymentAmount.toFixed(2)} ${paymentCurrency}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Tokens to Receive:</span>
              <span className="text-white">
                {effectiveTokenAmount.toLocaleString()} $SHARK
              </span>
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
              <span className="text-white/60">Expected Price At Launch:</span>
              <span className="text-[#26DDFF]">
                +{potentialROI >= 0 ? potentialROI.toFixed(0) : "N/A"}%
              </span>
            </div>
          </div>

          {/* Purchase Button */}
          <div>
            <button
              onClick={handlePurchase}
              disabled={
                isProcessing ||
                effectiveTokenAmount < 1 ||
                effectiveTokenAmount > 1000000
              }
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
            By purchasing tokens, you agree to our Terms of Service and Privacy
            Policy.
          </p>
        </div>
      );
    }

    // Fallback UI for edge cases
    return (
      <div className="flex flex-col justify-center items-center h-[400px] md:h-[500px]">
        <div className="w-12 md:w-16 h-12 md:h-16 rounded-full bg-blue-500/20 flex items-center justify-center mb-4">
          <Loader2 className="w-6 md:w-8 h-6 md:h-8 text-blue-400 animate-spin" />
        </div>
        <p className="mb-6 text-white/80 text-center text-sm sm:text-base">
          Checking wallet status...
        </p>
        <button
          onClick={handleConnectWallet}
          className="px-4 py-2 bg-red-500/20 text-white text-xs rounded-full mt-4"
        >
          Disconnect Wallet
        </button>
      </div>
    );
  };

  return (
    <div
      id="token-cta-section"
      className="relative w-full py-10 md:py-16 lg:py-20"
    >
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
                        <h4 className="font-semibold text-lg md:text-xl text-white">
                          {phase.name || `Phase ${phase.phase}`}
                        </h4>
                        <span
                          className={`px-2 md:px-3 py-1 rounded-full text-xs font-medium ${
                            phase.status === "active"
                              ? "bg-[rgba(0,255,128,0.2)] text-green-400 border border-green-500/30"
                              : phase.status === "upcoming"
                              ? "bg-[rgba(0,128,255,0.2)] text-blue-400 border border-blue-500/30"
                              : "bg-white/10 text-white/60 border border-white/20"
                          }`}
                        >
                          {phase.status.charAt(0).toUpperCase() +
                            phase.status.slice(1)}
                        </span>
                      </div>

                      {phase.description && (
                        <p className="text-xs sm:text-sm text-white/70 mb-1">
                          {phase.description}
                        </p>
                      )}

                      <div className="grid grid-cols-3 gap-2 md:gap-4 mb-3">
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">
                            Price
                          </p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">
                            {phase.price}
                          </p>
                        </div>
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">
                            Next Price
                          </p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">
                            {phase.nextPrice}
                          </p>
                        </div>
                        <div className="bg-[rgba(30,90,140,0.27)] backdrop-blur-[15px] rounded-xl p-2 md:p-3 text-center">
                          <p className="text-xs text-white/60 mb-0.5 md:mb-1">
                            Expected Projection
                          </p>
                          <p className="text-sm md:text-lg font-bold text-[#26DDFF]">
                            {phase.potentialROI}
                          </p>
                        </div>
                      </div>

                      <div className="w-full bg-[rgba(0,77,244,0.3)] rounded-full h-2">
                        <div
                          className={`bg-gradient-to-r from-[#00C3FD] to-[#0194FE] h-2 rounded-full ${getProgressWidth(
                            phase.soldTokens,
                            phase.totalTokens
                          )}`}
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
                                  {(
                                    (phase.totalTokens - phase.soldTokens) /
                                    1000000
                                  ).toFixed(1)}
                                  M
                                </span>{" "}
                                tokens remaining at this price
                              </p>
                            </div>
                          </div>

                          <div className="bg-[rgba(0,77,244,0.2)] border border-blue-500/30 rounded-lg p-3 md:p-4 text-xs sm:text-sm">
                            <p className="text-white/90">
                              <span className="font-bold text-[#26DDFF]">
                                Hot!
                              </span>{" "}
                              Tokens are selling fast in this phase. Don&apos;t
                              miss the opportunity to buy at {phase.price}{" "}
                              before the price increases to {phase.nextPrice}.
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-6 md:mt-10 pt-4 md:pt-6 border-t border-white/10">
                  <div className="text-center">
                    <p className="text-xs sm:text-sm text-white/70 mb-1 md:mb-2">
                      Total Allocation for Presale
                    </p>
                    <p className="text-xl md:text-2xl font-bold text-white">
                      {phases
                        .reduce((sum, phase) => sum + phase.totalTokens, 50_000_000)

                        .toLocaleString()}{" "}
                      $SHARK
                    </p>
                    <p className="text-xs text-white/50 mt-1">
                      20% of Total Supply + 50M reserved
                    </p>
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

                {renderPurchaseInterface()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
