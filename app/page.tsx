"use client";
import React, { useEffect, useState, useCallback } from "react";
import Header from "@/components/header";
import Hero from "@/components/hero";
import AboutUs from "@/components/AboutUs";
import TokenPresale from "@/components/TokenPresale";
import TokenCTA from "@/components/TokenCTA";
import Tokenomics from "@/components/Tokenomics";
import VestingInfo from "@/components/VestingInfo";
import InvestorBenefits from "@/components/InvestorBenefits";
import Showcase from "@/components/Showcase";
import Roadmap from "@/components/Roadmap";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SharkBackground from "@/components/SharkBackground";
import PageTransition from "@/components/PageTransition"; // Importando o componente de transição
import dynamic from "next/dynamic";
import { usePresaleData } from "@/hooks/usePresaleData";
import { useAuth } from "@/hooks/useAuth";

// Define interfaces for purchase data
interface Purchase {
  id: string;
  phaseId: string;
  amount: number;
  paymentCurrency: string;
  paymentAmount: number;
  timestamp: string;
  transactionId: string;
}

// Define interface for NFT rewards
interface PresaleNFT {
  id: string;
  name: string;
  tier: string;
  imageUrl?: string;
  benefits: string[];
}

// Define interface for user presale stats
interface UserPresaleStats {
  totalPurchases: number;
  totalTokens: number;
  purchases: Array<Purchase>;
  purchasesByPhase: Record<string, Array<Purchase>>;
  presaleNfts: Array<PresaleNFT>;
}

// Interface para o status de whitelist
interface WhitelistStatus {
  verified: boolean;
  message: string;
}

// Import wallet providers (without SSR)
const WalletProvider = dynamic(
  () => import("@/components/wallet-provider").then((mod) => mod.WalletProvider),
  {
    ssr: false,
  }
);

export default function Home() {
  const { presaleData, isLoading: isLoadingPresaleData, error } = usePresaleData();
  const { isAuthenticated, token, isAuthenticating } = useAuth();
  const [userTokens, setUserTokens] = useState(0);
  const [userPresaleStats, setUserPresaleStats] = useState<UserPresaleStats | null>(null);
  const [isLoadingUserStats, setIsLoadingUserStats] = useState(false);
  const [userStatsError, setUserStatsError] = useState<string | null>(null);
  
  // Estado para o status de whitelist
  const [whitelistStatus, setWhitelistStatus] = useState<WhitelistStatus | null>(null);
  const [isLoadingWhitelist, setIsLoadingWhitelist] = useState(false);
  const [whitelistError, setWhitelistError] = useState<string | null>(null);
  
  // Flag para controlar se a verificação inicial já foi realizada
  const [initialChecksDone, setInitialChecksDone] = useState(false);
  
  // Fetch user presale stats if user is authenticated
  const fetchUserPresaleStats = useCallback(async () => {
    if (!isAuthenticated || !token) {
      console.log("User not authenticated or no token available, skipping user stats fetch");
      return null;
    }

    setIsLoadingUserStats(true);
    setUserStatsError(null);
    
    console.log("Starting user stats fetch...");
    console.log("Auth token available:", !!token);

    try {
      // IMPORTANTE: Usamos a API intermediária correta
      const apiUrl = '/api/presale/user-status';
      console.log("Fetching from:", apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log("Response status:", response.status);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch user presale stats: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("User presale stats data received:", data);
      setUserPresaleStats(data);

      // Update userTokens with totalTokens from presale stats
      if (data.totalTokens !== undefined) {
        console.log(`Updating user tokens: ${data.totalTokens}`);
        setUserTokens(data.totalTokens);
        localStorage.setItem('userTokens', data.totalTokens.toString());
      } else {
        console.log("No totalTokens found in user stats data");
      }
      
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setUserStatsError(errorMessage);
      console.error("Error fetching user presale stats:", errorMessage);
      return null;
    } finally {
      setIsLoadingUserStats(false);
      console.log("User stats fetch completed");
    }
  }, [isAuthenticated, token]);
  
  // Função para verificar o status da whitelist (pode ser chamada novamente quando necessário)
  const checkWhitelistStatus = useCallback(async () => {
    if (!isAuthenticated || !token) {
      console.log("User not authenticated or no token available, skipping whitelist verification");
      return null;
    }

    setIsLoadingWhitelist(true);
    setWhitelistError(null);
    
    console.log("Starting whitelist verification...");

    try {
      const apiUrl = '/api/presale/whitelist-verification';
      console.log("Fetching whitelist status from:", apiUrl);
      
      const response = await fetch(apiUrl, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      console.log("Whitelist verification response status:", response.status);
      
      if (!response.ok) {
        throw new Error(`Failed to verify whitelist status: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      console.log("Whitelist verification data received:", data);
      setWhitelistStatus(data);
      return data;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setWhitelistError(errorMessage);
      console.error("Error verifying whitelist status:", errorMessage);
      return null;
    } finally {
      setIsLoadingWhitelist(false);
      console.log("Whitelist verification completed");
    }
  }, [isAuthenticated, token]);
  
  // Nova função para atualizar tokens do usuário
  const updateUserTokens = useCallback(async (forceRefresh = false) => {
    // Se não estiver autenticado, não faz sentido buscar
    if (!isAuthenticated || !token) {
      console.log("Not authenticated, skipping token update");
      return;
    }

    // Se estamos forçando uma atualização ou se não temos dados
    if (forceRefresh || !userPresaleStats) {
      await fetchUserPresaleStats();
    }
  }, [isAuthenticated, token, userPresaleStats, fetchUserPresaleStats]);

  // Função para realizar todas as verificações iniciais juntas
  const performInitialChecks = useCallback(async () => {
    if (!isAuthenticated || !token || initialChecksDone) {
      return;
    }
    
    console.log("Performing initial user data checks...");
    setIsLoadingWhitelist(true);
    setIsLoadingUserStats(true);
    
    try {
      // Executar ambas as verificações em paralelo para maior eficiência
      const [whitelistResult, statsResult] = await Promise.allSettled([
        checkWhitelistStatus(),
        fetchUserPresaleStats()
      ]);
      
      console.log("Initial checks completed:", {
        whitelist: whitelistResult.status === 'fulfilled' ? 'success' : 'failed',
        stats: statsResult.status === 'fulfilled' ? 'success' : 'failed'
      });
      
      // Marcar como concluída mesmo se houver erros, para evitar tentativas repetidas
      setInitialChecksDone(true);
    } catch (error) {
      console.error("Error during initial checks:", error);
      // Mesmo em caso de erro, marcamos como concluído para evitar loop infinito
      setInitialChecksDone(true);
    } finally {
      setIsLoadingWhitelist(false);
      setIsLoadingUserStats(false);
    }
  }, [isAuthenticated, token, initialChecksDone, checkWhitelistStatus, fetchUserPresaleStats]);

  // Limpar o estado quando o usuário desconecta
  useEffect(() => {
    if (!isAuthenticated) {
      setInitialChecksDone(false);
      setWhitelistStatus(null);
      setUserPresaleStats(null);
    }
  }, [isAuthenticated]);

  // Trigger para verificações iniciais quando o usuário é autenticado
  useEffect(() => {
    // Verificação principal: quando o usuário está autenticado mas ainda não realizamos as verificações
    if (isAuthenticated && token && !initialChecksDone) {
      console.log("Authentication completed, running initial checks");
      performInitialChecks();
    }

    // Verificação de segurança: se o usuário está autenticado mas não conseguimos fazer as verificações
    // após um tempo, marcamos como concluído para evitar loop de loading
    if (isAuthenticated && !initialChecksDone) {
      const timer = setTimeout(() => {
        console.log("Forcing initialChecksDone after timeout");
        setInitialChecksDone(true);
      }, 3000); // Reduzido para 3 segundos para melhor experiência do usuário
      
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, token, initialChecksDone, performInitialChecks]);

  // Verificação adicional para resolver problemas de estado iniciais
  useEffect(() => {
    // Se o usuário estiver autenticado e não estiver mais carregando, garantimos que as verificações sejam marcadas como concluídas
    // após um breve período para dar tempo aos processos normais de verificação
    if (isAuthenticated && !isAuthenticating && !isLoadingWhitelist && !isLoadingUserStats && !initialChecksDone) {
      const finalSafetyTimer = setTimeout(() => {
        console.log("Final safety timer: forcing initialChecksDone");
        setInitialChecksDone(true);
      }, 2000);
      
      return () => clearTimeout(finalSafetyTimer);
    }
  }, [isAuthenticated, isAuthenticating, isLoadingWhitelist, isLoadingUserStats, initialChecksDone]);

  // Fetch user tokens from localStorage on mount
  useEffect(() => {
    // If not authenticated, try to get tokens from localStorage
    if (!isAuthenticated) {
      const storedTokens = localStorage.getItem('userTokens');
      if (storedTokens) {
        console.log("Loading tokens from localStorage:", storedTokens);
        setUserTokens(Number(storedTokens));
      }
    }
  }, [isAuthenticated]);

  // Handle error state (optional)
  if (error) {
    console.error("Error fetching presale data:", error);
  }

  return (
    <WalletProvider>
      <div className="min-h-screen w-full max-w-7xl mx-auto px-3 sm:px-4 relative">
        {/* First blur effect */}
        <div className="absolute w-[593px] h-[652px] left-[-700px] top-[-400px] blur-[100px] rotate-[6.58deg] bg-gradient-to-br from-[#0194FE] to-transparent opacity-40"></div>
        {/* SVG-like light effect */}
        <div
          className="fixed w-screen h-screen left-1/2 top-0 -translate-x-1/2 overflow-hidden opacity-90 pointer-events-none"
          style={{
            background:
              "linear-gradient(120deg, rgba(0,3,9,0.6) 17.5%, rgba(1,43,90,0.85) 48.5%, rgba(1,148,254,0.6) 72%, rgba(4,34,107,0.3) 83.3%)",
            maskImage:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
          }}
        ></div>
        {/* Add SharkBackground component with z-index to position it behind content */}
        <div className="fixed inset-0 z-[-1] pointer-events-none">
          <SharkBackground />
        </div>

        <PageTransition>
          <Header />
          <Hero 
            presaleData={presaleData} 
            isAuthenticated={isAuthenticated}
            userTokens={userTokens}
            whitelistStatus={whitelistStatus} 
            isLoadingWhitelist={isLoadingWhitelist}
            checkWhitelistStatus={checkWhitelistStatus}
            initialChecksDone={initialChecksDone}
            onPurchaseComplete={updateUserTokens}
          />
          <AboutUs 
            userTokens={userTokens} 
            isAuthenticated={isAuthenticated} 
          />
          <TokenPresale presaleData={presaleData} />
          <TokenCTA 
            isAuthenticated={isAuthenticated}
            presaleData={presaleData} 
            whitelistStatus={whitelistStatus}
            isLoadingWhitelist={isLoadingWhitelist}
            checkWhitelistStatus={checkWhitelistStatus}
            onPurchaseComplete={updateUserTokens}
            initialChecksDone={initialChecksDone}
          />
          <Tokenomics />
          <VestingInfo />
          <InvestorBenefits presaleData={presaleData} />
          <Showcase />
          <Roadmap />
          <FAQ />
          <Footer />
        </PageTransition>
      </div>
    </WalletProvider>
  );
}