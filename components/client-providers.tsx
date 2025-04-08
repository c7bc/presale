"use client";

import { ReactNode } from "react";
import { WalletProvider } from "./wallet-provider";

interface ClientProvidersProps {
  children: ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <WalletProvider>
      {children}
    </WalletProvider>
  );
}