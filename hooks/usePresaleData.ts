import { useState, useEffect } from 'react';

// Define types for presale data
export interface PresalePhase {
  id: string;
  phase_number: number;
  name: string;
  token_price: number;
  start_date: string;
  end_date: string;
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
  allPhases?: PresalePhase[];
  tokenPrices: TokenPrices;
}

export function usePresaleData() {
  const [presaleData, setPresaleData] = useState<PresaleData>({
    isActive: true,
    currentPhase: {
      id: "",
      phase_number: 1,
      name: "Early Bird",
      token_price: 0.01,
      start_date: "",
      end_date: "",
      is_active: true,
      max_purchase: 10000,
      min_purchase: 100
    },
    tokenPrices: {
      SOL: 250.75,
      USDT: 1,
      USDC: 1,
      lastUpdated: ""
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