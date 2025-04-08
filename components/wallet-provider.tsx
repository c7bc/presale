"use client";

import React, { useMemo, ReactNode } from 'react';
import { ConnectionProvider, WalletProvider as SolanaWalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter, SolflareWalletAdapter, LedgerWalletAdapter, TorusWalletAdapter, MathWalletAdapter, Coin98WalletAdapter, NightlyWalletAdapter } from '@solana/wallet-adapter-wallets';
import '@solana/wallet-adapter-react-ui/styles.css';

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider = ({ children }: WalletProviderProps) => {
  // Array of RPC endpoints with WebSocket support (QuickNode as primary)
  const RPC_ENDPOINTS = useMemo(() => [
    // QuikNode (priority 1)
    {
      http: 'https://frosty-wiser-energy.solana-mainnet.quiknode.pro/e4ddcf68b8e8655b8f0aa0ed885df93217b30f61/',
      ws: 'wss://frosty-wiser-energy.solana-mainnet.quiknode.pro/e4ddcf68b8e8655b8f0aa0ed885df93217b30f61/'
    },
    // Helius (priority 2)
    {
      http: 'https://mainnet.helius-rpc.com/?api-key=3793cc98-271f-41d1-b39f-a28e57f91449',
      ws: 'wss://mainnet.helius-rpc.com/ws?api-key=3793cc98-271f-41d1-b39f-a28e57f91449'
    },
    // Extrnode (priority 3)
    {
      http: 'https://solana-mainnet.rpc.extrnode.com',
      ws: 'wss://solana-mainnet.rpc.extrnode.com/ws'
    },
    // Other endpoints (backup)
    {
      http: 'https://solana-mainnet.wallet.brave.com/',
      ws: 'wss://solana-mainnet.wallet.brave.com/'
    },
    {
      http: 'https://rpc.ankr.com/solana',
      ws: 'wss://rpc.ankr.com/solana/ws'
    }
  ], []);

  // Get primary endpoint (QuickNode)
  const primaryEndpoint = useMemo(() => RPC_ENDPOINTS[0], [RPC_ENDPOINTS]);

  // Wallet adapters
  const wallets = useMemo(() => [
    new PhantomWalletAdapter(), 
    new SolflareWalletAdapter(), 
    new LedgerWalletAdapter(), 
    new TorusWalletAdapter(), 
    new MathWalletAdapter(), 
    new Coin98WalletAdapter(), 
    new NightlyWalletAdapter()
  ], []);

  return (
    <ConnectionProvider 
      endpoint={primaryEndpoint.http}
      config={{
        wsEndpoint: primaryEndpoint.ws,
        commitment: 'confirmed',
        disableRetryOnRateLimit: false
      }}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>{children}</WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
};