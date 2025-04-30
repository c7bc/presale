import { useState, useEffect, useCallback, useRef } from "react";
import { useWallet, WalletContextState } from "@solana/wallet-adapter-react";
import { jwtDecode } from "jwt-decode";
import bs58 from 'bs58';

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

// Strong global auth state with timeout handling
const globalAuthState = {
  authInProgress: false,
  lastAuthAttemptTime: 0,
  authPromise: null as Promise<any> | null,
  pendingWalletAddress: null as string | null,

  // Method to set auth in progress with automatic timeout
  setAuthInProgress: (inProgress: boolean, walletAddress: string | null = null) => {
    globalAuthState.authInProgress = inProgress;
    globalAuthState.pendingWalletAddress = walletAddress;

    if (inProgress) {
      globalAuthState.lastAuthAttemptTime = Date.now();

      // Auto-reset after 30 seconds in case something goes wrong
      setTimeout(() => {
        if (globalAuthState.authInProgress &&
            globalAuthState.pendingWalletAddress === walletAddress) {
          console.log('Auth timeout reached, resetting global auth state');
          globalAuthState.authInProgress = false;
          globalAuthState.pendingWalletAddress = null;
          globalAuthState.authPromise = null;
        }
      }, 30000);
    }
  }
};

// Improved sign message function with better error handling
const signMessage = async (wallet: WalletContextState): Promise<SignedData | null> => {
  if (!wallet.publicKey || !wallet.signMessage) {
    console.error('Wallet not connected or does not support message signing');
    return null;
  }

  const publicKey = wallet.publicKey.toString();
  const message = generateAuthMessage();
  const encodedMessage = new TextEncoder().encode(message);

  console.log('Signing message with wallet...');

  try {
    // Give the wallet time to prepare
    await new Promise(resolve => setTimeout(resolve, 500));

    // Double check wallet is still connected
    if (!wallet.connected || !wallet.signMessage) {
      console.error('Wallet disconnected during signing preparation');
      return null;
    }

    const signature = await wallet.signMessage(encodedMessage);
    console.log('Message signed successfully');

    return {
      publicKey,
      signature: bs58.encode(signature),
      message,
    };
  } catch (error) {
    console.error('Error during signature process:', error);
    const errorMessage = error instanceof Error ? error.message : 'Unknown signing error';
    throw new Error(`Failed to sign message: ${errorMessage}`);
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
  const disconnectInProgress = useRef<boolean>(false);
  const disconnectTimestamp = useRef<number>(0);
  const isMounted = useRef<boolean>(true);
  const authProcessStarted = useRef<boolean>(false);

  useEffect(() => {
    isMounted.current = true;
    return () => { isMounted.current = false; };
  }, []);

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

      if (isMounted.current) {
        setUserData({
          nft_count: data.user.nftsCount,
          active_loans: data.user.activeLoansCount,
          pending_loans: data.user.pendingLoansCount,
          last_updated: new Date().toISOString(),
          isBanned: data.user.user.banned,
          id: data.user.user.id
        });
      }
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  // Define clearAuth first
  const clearAuth = useCallback(() => {
    console.log("Clearing authentication data");
    localStorage.removeItem("auth_token");

    if (isMounted.current) {
      setToken(null);
      setIsAuthenticated(false);
      setUserData({
        nft_count: 0,
        active_loans: 0,
        last_updated: "",
        isBanned: false,
      });
    }

    lastAuthenticatedWallet.current = null;
    // No external dependencies that change, so the dependency array is empty.
    // State setters and refs don't need to be listed.
  }, []);

  // Now define authenticate, which uses clearAuth
  const authenticate = useCallback(async (force = false): Promise<string | null> => {
    // Skip if disconnecting or recent disconnect (within last 3 seconds)
    if (disconnectInProgress.current || (Date.now() - disconnectTimestamp.current < 3000)) {
      console.log("Disconnect in progress or recent, skipping authentication");
      return null;
    }

    // Skip if no wallet connection
    if (!wallet.connected || !wallet.publicKey) {
      console.log("Wallet not connected, can't authenticate");
      return null;
    }

    const currentWalletAddress = wallet.publicKey.toString();
    const previousAuthenticatedWallet = lastAuthenticatedWallet.current; // Store previous state before potential update

    // Skip if already authenticated with this wallet (unless force=true)
    if (!force && lastAuthenticatedWallet.current === currentWalletAddress &&
        token && checkTokenExpiration(token)) {
      console.log("Already authenticated with this wallet");
      return token;
    }

    // Most important: Check if global authentication is in progress
    // If it is for the same wallet, reuse the promise
    if (globalAuthState.authInProgress) {
      if (globalAuthState.pendingWalletAddress === currentWalletAddress &&
          globalAuthState.authPromise) {
        console.log("Auth already in progress for this wallet, waiting for result");
        try {
          return await globalAuthState.authPromise;
        } catch (error) {
          console.error("Waiting for existing auth failed:", error);
          return null;
        }
      } else {
        console.log("Auth in progress for different wallet, skipping");
        return null;
      }
    }

    // Set auth in progress before proceeding
    globalAuthState.setAuthInProgress(true, currentWalletAddress);
    setIsAuthenticating(true);
    setError(null);
    authProcessStarted.current = true;

    // Create and store the authentication promise
    const authPromise = (async () => {
      try {
        console.log("Starting authentication for wallet", currentWalletAddress);

        // Wait a moment before signing to let UI updates complete
        await new Promise(resolve => setTimeout(resolve, 800));

        // Check if wallet is still connected
        if (!wallet.connected || !wallet.publicKey) {
          throw new Error("Wallet disconnected during authentication");
        }

        if (disconnectInProgress.current) {
          throw new Error("Disconnect started during authentication");
        }

        // Sign the message
        const signedData = await signMessage(wallet);
        if (!signedData) {
          throw new Error("Failed to sign message");
        }

        // Send to server
        const response = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(signedData),
        });

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.error || "Authentication error");
        }

        const data = await response.json();
        const newToken = data.token;

        if (!newToken) {
          throw new Error("No token returned from server");
        }

        // Save token and update state
        localStorage.setItem("auth_token", newToken);

        if (isMounted.current) {
          setToken(newToken);
          setIsAuthenticated(true);
          lastAuthenticatedWallet.current = currentWalletAddress; // Update the ref *after* successful auth
        }

        await fetchUserData(newToken);
        console.log("Authentication successful for wallet", currentWalletAddress);

        // Check if this is the first successful authentication for this wallet in this session/flow
        if (previousAuthenticatedWallet !== currentWalletAddress) {
          console.log("First authentication for this wallet session, reloading page.");
          // Add a very small delay to allow state updates potentially finish before reload
          setTimeout(() => window.location.reload(), 100);
        }

        return newToken;
      } catch (error) {
        console.error("Authentication error:", error);
        const errorMessage = error instanceof Error ? error.message : "Unknown error";

        if (isMounted.current) {
          setError(errorMessage);
          // Only clear auth if it's not a disconnection-related error
          if (!disconnectInProgress.current) {
            clearAuth(); // Call clearAuth here
          }
        }

        throw error; // Re-throw error for the promise chain
      } finally {
        if (isMounted.current) {
          setIsAuthenticating(false);
        }

        // Clear global auth state only if this instance initiated it
        if (globalAuthState.pendingWalletAddress === currentWalletAddress) {
            globalAuthState.setAuthInProgress(false);
            globalAuthState.authPromise = null;
        }
        authProcessStarted.current = false;
      }
    })();

    // Store the promise globally
    globalAuthState.authPromise = authPromise;

    return authPromise;
    // Dependencies: wallet object (for connection status, publicKey, signMessage), token state.
    // clearAuth is called, but since it's stable via its own useCallback, we don't need to list it.
  }, [wallet, token]);

  // Define safeDisconnect, which uses clearAuth
  const safeDisconnect = useCallback(async () => {
    try {
      console.log("Starting safe disconnection process");
      disconnectInProgress.current = true;
      disconnectTimestamp.current = Date.now();

      // Clear auth first
      clearAuth(); // Call clearAuth here

      // If wallet is connected, try to disconnect
      if (wallet.connected && wallet.disconnect) {
        try {
          // Add a small delay to ensure state updates before attempting disconnect
          await new Promise(resolve => setTimeout(resolve, 100));

          // Check again if wallet is still connected before disconnecting
          if (wallet.connected) {
            await wallet.disconnect();
          } else {
            console.log("Wallet already disconnected, skipping disconnect call");
          }
        } catch (error) {
          // Ignore disconnect errors as the wallet might already be disconnected
          console.error("Error during wallet disconnect:", error);
        }
      }

      console.log("Safe disconnection completed");
    } catch (error) {
      console.error("Error during safe disconnect:", error);
    } finally {
      // Set a timeout to reset the disconnect flag after delay
      setTimeout(() => {
        disconnectInProgress.current = false;
      }, 3000);
    }
    // Dependencies: wallet object (for connected status, disconnect method).
    // clearAuth is called, but stable.
  }, [wallet]);

  // Handle initial loading of auth from localStorage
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
          clearAuth(); // Call clearAuth here
        }
      } catch (error) {
        console.error("Error initializing auth:", error);
        clearAuth(); // Call clearAuth here
      } finally {
        if (isMounted.current) { // Check mount status before setting loading state
           setIsLoading(false);
        }
      }
    };

    initAuth();
    // This effect should run once on mount. clearAuth is stable.
  }, [clearAuth]); // Include clearAuth as it's called inside

  // Handle wallet connection changes with significantly improved logic
  useEffect(() => {
    // Skip while loading or if auth is in progress by this hook instance or globally
    // Check global auth state more carefully
    const currentWalletAddr = wallet.publicKey?.toString();
    if (isLoading || authProcessStarted.current || (globalAuthState.authInProgress && globalAuthState.pendingWalletAddress !== currentWalletAddr)) {
      return;
    }

    // Skip if a disconnect was recently performed
    if (Date.now() - disconnectTimestamp.current < 3000) {
      return;
    }

    const handleWalletChange = async () => {
      const currentWalletAddress = wallet.publicKey?.toString(); // Re-check inside async

      // Handle disconnection
      if (!wallet.connected || !currentWalletAddress) {
        // Check if we're not already handling a disconnect and if there was a token
        if (!disconnectInProgress.current && token) {
            disconnectInProgress.current = true;
            disconnectTimestamp.current = Date.now(); // Record disconnect time

            console.log("Wallet disconnected, clearing auth");
            clearAuth(); // Call clearAuth here

            // Reset disconnect flag after a delay
            setTimeout(() => {
                disconnectInProgress.current = false;
            }, 3000); // Match disconnect timeout
        }
        return;
      }

      // Reset disconnect flag if wallet is connected
      disconnectInProgress.current = false;

      const storedToken = localStorage.getItem("auth_token");

      // If we have a valid token, check if it matches current wallet
      if (storedToken && checkTokenExpiration(storedToken)) {
        try {
          const decodedToken = jwtDecode<DecodedToken>(storedToken);

          if (decodedToken.publicKey === currentWalletAddress) {
            // Token matches wallet, ensure state is consistent
            if (!token || !isAuthenticated) {
                setToken(storedToken);
                setIsAuthenticated(true);
                lastAuthenticatedWallet.current = currentWalletAddress;
                // Optionally fetch user data if needed
                // await fetchUserData(storedToken);
            }
            return; // Already authenticated with the correct wallet
          } else {
            // Different wallet connected than token, clear old auth and authenticate
            console.log("Wallet changed, clearing old auth and re-authenticating");
            clearAuth(); // Call clearAuth here

            // Authenticate after delay
            setTimeout(async () => {
              // Re-check conditions inside timeout
              if (wallet.connected && wallet.publicKey?.toString() === currentWalletAddress && !globalAuthState.authInProgress) {
                try {
                  await authenticate(true); // Force re-authentication
                } catch (error) {
                  console.error("Re-authentication failed after wallet change:", error);
                }
              }
            }, 1500); // Slightly shorter delay for wallet change
          }
        } catch (error) {
          console.error("Error decoding token during wallet change:", error);
          clearAuth(); // Call clearAuth here
        }
        return;
      }

      // No valid token but wallet is connected, authenticate after delay
      // Add check for global auth state here too
      if (wallet.connected && !token && !isAuthenticating && !globalAuthState.authInProgress) {
        console.log("Wallet connected without valid token, will authenticate");

        // Delay to prevent immediate authentication on connection
        setTimeout(async () => {
          // Re-check conditions inside timeout
          if (wallet.connected && wallet.publicKey?.toString() === currentWalletAddress && !globalAuthState.authInProgress) {
            try {
              await authenticate(); // No need to force here
            } catch (error) {
              console.error("Initial authentication failed:", error);
            }
          }
        }, 2000);
      }
    };

    handleWalletChange();
    // Dependencies: wallet connection/publicKey trigger changes.
    // isLoading prevents running too early.
    // token, isAuthenticated, isAuthenticating prevent unnecessary runs or conflicts.
    // authenticate and clearAuth are stable callbacks called inside.
  }, [wallet.connected, wallet.publicKey, isLoading, token, isAuthenticated, isAuthenticating, authenticate, clearAuth]);


  return {
    token,
    isAuthenticating,
    authenticate,
    clearAuth,
    safeDisconnect,
    isAuthenticated,
    isLoading,
    userData,
    error,
  };
}