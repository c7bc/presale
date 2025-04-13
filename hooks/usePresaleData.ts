import { useState, useEffect } from 'react';

// Define types for presale data
export interface PresalePhase {
  id: string;
  phase_number: number;
  name: string;
  description: string;
  token_price: number;
  start_date: string;
  end_date: string;
  allocation_amount: number;
  tokens_sold: number;
  is_active: boolean;
  max_purchase: number;
  min_purchase: number;
}

export interface TokenPrices {
  SOL: number;
  USDT: number;
  USDC: number;
  lastUpdated: string;
}

export interface PresaleData {
  isActive: boolean;
  currentPhase: PresalePhase;
  allPhases: PresalePhase[];
  tokenPrices: TokenPrices;
}

export function usePresaleData() {
  const [presaleData, setPresaleData] = useState<PresaleData>({
    isActive: true,
    currentPhase: {
      id: "phase-1",
      phase_number: 1,
      name: "Teste",
      description: "Depois me lembra de colocar um estado igual dos dados lá do supabase kk.",
      token_price: 0.01,
      start_date: new Date().toISOString(),
      end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      allocation_amount: 40000000,
      tokens_sold: 13200000,
      is_active: true,
      max_purchase: 1000000,
      min_purchase: 1000
    },
    allPhases: [
      {
        id: "phase-1",
        phase_number: 1,
        name: "Teste",
        description: "Depois me lembra de colocar um estado igual dos dados lá do supabase kk.",
        token_price: 0.01,
        start_date: new Date().toISOString(),
        end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        allocation_amount: 40000000,
        tokens_sold: 13200000,
        is_active: true,
        max_purchase: 1000000,
        min_purchase: 1000
      },
      {
        id: "phase-2",
        phase_number: 2,
        name: "Teste 2",
        description: "Depois me lembra de colocar um estado igual dos dados lá do supabase kk.",
        token_price: 0.10,
        start_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        allocation_amount: 50000000,
        tokens_sold: 0,
        is_active: false,
        max_purchase: 1000000,
        min_purchase: 1000
      },
      {
        id: "phase-3",
        phase_number: 3,
        name: "Teste 3",
        description: "Depois me lembra de colocar um estado igual dos dados lá do supabase kk.",
        token_price: 0.50,
        start_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        end_date: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000).toISOString(),
        allocation_amount: 60000000,
        tokens_sold: 0,
        is_active: false,
        max_purchase: 1000000,
        min_purchase: 1000
      }
    ],
    tokenPrices: {
      SOL: 250.75,
      USDT: 1,
      USDC: 1,
      lastUpdated: new Date().toISOString()
    }
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Function to fetch presale data
  const fetchPresaleData = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/presale/status');
      
      if (!response.ok) {
        throw new Error(`Failed to fetch presale data: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }
      
      setPresaleData(data);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      console.error("Error fetching presale data:", errorMessage);
      
      // If there's an error, we'll continue using the default data
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on mount
  useEffect(() => {
    fetchPresaleData();
    
    // Set up interval to refresh data every 5 minutes
    const intervalId = setInterval(fetchPresaleData, 5 * 60 * 1000);
    
    // Clean up interval on unmount
    return () => clearInterval(intervalId);
  }, []);

  return {
    presaleData,
    isLoading,
    error,
    refetch: fetchPresaleData
  };
}