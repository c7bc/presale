import { useState, useEffect, useCallback, useRef } from "react";
import { useWallet, WalletContextState } from "@solana/wallet-adapter-react";
import { jwtDecode } from "jwt-decode";

interface SignedData {
  publicKey: string;
  signature: string;
  message: string;
}

interface UserData {
  nft_count: number;
  active_loans: number;
  pending_loans?: number;
  last_updated: string;
  isBanned: boolean;
  id?: string;
}

interface DecodedToken {
  publicKey: string;
  exp: number;
  [key: string]: string | number | boolean;
}

// Create a unique challenge message for authentication
const generateAuthMessage = (): string => {
  return `LoanShark Authentication: Please sign this message to verify ownership of your wallet for login or registration. This process does not involve any transaction or cost.`;
};

// Sign message with wallet
const signMessage = async (wallet: WalletContextState): Promise<SignedData | null> => {
  try {
    if (!wallet.publicKey || !wallet.signMessage) {
      console.error('Wallet not connected or does not support message signing');
      return null;
    }

    const publicKey = wallet.publicKey.toString();
    const message = generateAuthMessage();
    const encodedMessage = new TextEncoder().encode(message);
    
    // Sign the message with the wallet
    const signature = await wallet.signMessage(encodedMessage);
    
    // Return the data needed for authentication
    return {
      publicKey,
      signature: Buffer.from(signature).toString('hex'),
      message,
    };
  } catch (error) {
    console.error('Error signing message:', error);
    throw new Error('Failed to sign message with wallet');
  }
};

export function useAuth() {
  const wallet = useWallet();
  const [token, setToken] = useState<string | null>(null);
  const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [userData, setUserData] = useState<UserData>({
    nft_count: 0,
    active_loans: 0,
    last_updated: "",
    isBanned: false,
  });
  const [error, setError] = useState<string | null>(null);
  
  // Tracking refs
  const lastAuthenticatedWallet = useRef<string | null>(null);
  const authInProgress = useRef<boolean>(false);
  const walletChangeInProgress = useRef<boolean>(false);
  const authAttemptTimestamp = useRef<number>(0);

  const checkTokenExpiration = (token: string): boolean => {
    try {
      const decodedToken = jwtDecode<DecodedToken>(token);
      const currentTime = Date.now() / 1000;
      return decodedToken.exp > currentTime;
    } catch {
      return false;
    }
  };

  const fetchUserData = async (authToken: string): Promise<void> => {
    if (!authToken) return;
    
    try {
      const response = await fetch("/api/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          token: authToken,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch user data");
      }

      const data = await response.json();

      setUserData({
        nft_count: data.user.nftsCount,
        active_loans: data.user.activeLoansCount,
        pending_loans: data.user.pendingLoansCount,
        last_updated: new Date().toISOString(),
        isBanned: data.user.user.banned,
        id: data.user.user.id
      });      
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
      setError(errorMessage);
    }
  };

  const authenticate = useCallback(async (force = false): Promise<string | null> => {
    // Prevent multiple rapid authentication attempts
    const now = Date.now();
    if (!force && now - authAttemptTimestamp.current < 2000) {
      console.log("Auth attempt too soon after previous attempt, skipping");
      return token;
    }
    
    // Don't authenticate if already in progress
    if (authInProgress.current) {
      console.log("Authentication already in progress, skipping");
      return token;
    }
    
    if (!wallet.connected || !wallet.publicKey) {
      console.log("Wallet not connected, can't authenticate");
      return null;
    }
    
    const currentWalletAddress = wallet.publicKey.toString();
    
    // Skip if we're already authenticated with this wallet and not forcing
    if (!force && lastAuthenticatedWallet.current === currentWalletAddress && token) {
      console.log("Already authenticated with this wallet");
      return token;
    }
    
    // Set flags to prevent multiple authentication attempts
    authInProgress.current = true;
    authAttemptTimestamp.current = now;
    setIsAuthenticating(true);
    console.log("Starting authentication for wallet", currentWalletAddress);
    
    try {
      const signedData = await signMessage(wallet);
      
      if (!signedData) {
        throw new Error("Failed to sign message");
      }
      
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signedData),
      });
      
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Authentication error");
      }

      const newToken = data.token;
      localStorage.setItem("auth_token", newToken);
      setToken(newToken);
      setIsAuthenticated(true);
      lastAuthenticatedWallet.current = currentWalletAddress;
      
      await fetchUserData(newToken);
      console.log("Authentication successful for wallet", currentWalletAddress);
      return newToken;
    } catch (error) {
      console.error("Authentication error:", error);
      const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
      setError(errorMessage);
      throw error;
    } finally {
      setIsAuthenticating(false);
      authInProgress.current = false;
    }
  }, [wallet, token]);

  const clearAuth = useCallback(() => {
    localStorage.removeItem("auth_token");
    setToken(null);
    setIsAuthenticated(false);
    lastAuthenticatedWallet.current = null;
    setUserData({
      nft_count: 0,
      active_loans: 0,
      last_updated: "",
      isBanned: false,
    });
  }, []);

  // Initial auth state from localStorage
  useEffect(() => {
    const initAuth = async () => {
      setIsLoading(true);
      const storedToken = localStorage.getItem("auth_token");
      
      try {
        if (storedToken && checkTokenExpiration(storedToken)) {
          const decodedToken = jwtDecode<DecodedToken>(storedToken);
          lastAuthenticatedWallet.current = decodedToken.publicKey;
          setToken(storedToken);
          setIsAuthenticated(true);
          await fetchUserData(storedToken);
        } else if (storedToken) {
          // Token exists but is expired
          clearAuth();
        }
      } catch {
        console.error("Error initializing auth");
        clearAuth();
      } finally {
        setIsLoading(false);
      }
    };
    
    initAuth();
  }, [clearAuth]);

  // Handle wallet connection/disconnection
  useEffect(() => {
    // Skip while loading or if a wallet change is in progress
    if (isLoading || walletChangeInProgress.current) {
      return;
    }

    const handleWalletChange = async () => {
      // Set a flag to prevent concurrent wallet change handling
      walletChangeInProgress.current = true;
      
      try {
        const storedToken = localStorage.getItem("auth_token");
        const currentWalletAddress = wallet.publicKey?.toString();
        
        // 1. If wallet disconnected but we have a token, clear auth
        if (!wallet.connected || !currentWalletAddress) {
          if (storedToken) {
            console.log("Wallet disconnected, clearing auth");
            clearAuth();
          }
          return;
        }
        
        // 2. If we have a valid token, check if it matches current wallet
        if (storedToken && checkTokenExpiration(storedToken)) {
          const decodedToken = jwtDecode<DecodedToken>(storedToken);
          
          // If token wallet doesn't match connected wallet, authenticate again
          if (decodedToken.publicKey !== currentWalletAddress) {
            console.log("Wallet changed, re-authenticating");
            await authenticate(true); // Force authentication
          } else {
            // Update last authenticated wallet reference
            lastAuthenticatedWallet.current = currentWalletAddress;
          }
          return;
        }
        
        // 3. If wallet connected but no valid token, authenticate
        if (wallet.connected && (!storedToken || !checkTokenExpiration(storedToken))) {
          console.log("No valid token, authenticating");
          await authenticate();
        }
      } catch (error) {
        console.error("Error handling wallet change:", error);
      } finally {
        walletChangeInProgress.current = false;
      }
    };
    
    handleWalletChange();
  }, [wallet.connected, wallet.publicKey, isLoading, authenticate, clearAuth]);

  return {
    token,
    isAuthenticating,
    authenticate,
    clearAuth,
    isAuthenticated,
    isLoading,
    userData,
    error,
  };
}