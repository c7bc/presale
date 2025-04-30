"use client";
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useWallet } from "@solana/wallet-adapter-react";
import dynamic from 'next/dynamic';
import { useAuth } from '../hooks/useAuth';
import { useRouter, usePathname } from 'next/navigation';

// Dynamically import the wallet button with SSR disabled
const ClientOnlyWalletButton = dynamic(
  () => import('./client-only-wallet-button'),
  { ssr: false }
);

// Reusable NavLink Component with enhanced scroll handling
const NavLink = ({ href = '#', active = false, children }: {
  href: string; 
  active?: boolean; 
  children: React.ReactNode;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Only handle hash navigations
    if (href.startsWith('#')) {
      e.preventDefault();
      
      // If we're already on home page
      if (pathname === '/') {
        const targetId = href.replace('#', '');
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({ 
            behavior: 'smooth'
          });
        }
      } else {
        // If we're on another page, navigate to home page with the hash
        router.push(`/${href}`);
      }
    }
  };
  
  return (
    <div className="relative">
      <Link href={href} onClick={handleClick}>
        <span className={`text-base font-normal transition-colors ${active ? 'text-white' : 'text-white/50 hover:text-white/80'}`}>
          {children}
        </span>
      </Link>
      {active && (
        <div className="w-11 h-0.5 absolute left-0.5 top-[37px] bg-gradient-to-r from-[#00C3FD] to-[#0194FE] rounded-full shadow-[0px_16px_30px_#003861]"></div>
      )}
    </div>
  );
};

// Custom wallet button that uses our styling
const CustomWalletButton = () => {
  const { wallet, publicKey } = useWallet();
  const { safeDisconnect } = useAuth();
  const [walletAddress, setWalletAddress] = useState<string>("");
  const [isConnecting, setIsConnecting] = useState(false);
  const [isDisconnecting, setIsDisconnecting] = useState(false);

  // Handle wallet connection with debouncing to prevent multiple authentication requests
  const handleConnect = async () => {
    if (isConnecting || isDisconnecting) return; // Prevent operations while in progress

    if (publicKey) {
      try {
        setIsDisconnecting(true);
        // Use the safe disconnect method instead of directly calling disconnect
        await safeDisconnect();
        console.log("Wallet safely disconnected");
      } catch (error) {
        console.error("Error disconnecting wallet:", error);
      } finally {
        // Add a delay before resetting the disconnecting state
        setTimeout(() => {
          setIsDisconnecting(false);
        }, 2000);
      }
    } else if (wallet) {
      try {
        setIsConnecting(true);
        // Open the wallet - authentication will happen in useAuth hook
        document.querySelector('.wallet-adapter-button')?.dispatchEvent(
          new MouseEvent('click', { bubbles: true })
        );
      } catch (error) {
        console.error("Error during wallet connection:", error);
      } finally {
        // Add delay before resetting the connecting state
        setTimeout(() => {
          setIsConnecting(false);
        }, 2000);
      }
    } else {
      // If no wallet is selected, show the wallet modal
      document.querySelector('.wallet-adapter-button')?.dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
    }
  };

  // Format wallet address for display
  useEffect(() => {
    if (publicKey) {
      const address = publicKey.toString();
      setWalletAddress(`${address.substring(0, 4)}...${address.substring(address.length - 4)}`);
    } else {
      setWalletAddress("");
    }
  }, [publicKey]);

  return (
    <div className="relative">
      <div className="absolute -z-10 w-[140px] h-10 right-5 bottom-[-10px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>
      
      <button 
        onClick={handleConnect}
        disabled={isConnecting || isDisconnecting}
        className="flex h-12 border-2 border-[#0194FE] rounded-[23.5px] overflow-hidden disabled:opacity-70"
      >
        {publicKey ? (
          <div className="px-4 xl:px-10 flex items-center justify-center">
            <span className="text-white text-sm xl:text-lg font-bold whitespace-nowrap">{walletAddress}</span>
          </div>
        ) : null}
        <div className="px-3 xl:px-5 flex items-center justify-center rounded-l-4xl bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2]">
          <span className="text-white text-sm xl:text-lg font-bold whitespace-nowrap">
            {isConnecting ? "Connecting..." : 
             isDisconnecting ? "Disconnecting..." : 
             publicKey ? "Disconnect" : "Connect wallet"}
          </span>
        </div>
      </button>
      
      {/* Hidden wallet adapter button for triggering wallet modal */}
      <div className="hidden">
        <ClientOnlyWalletButton />
      </div>
    </div>
  );
};

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const pathname = usePathname();
  
  return (
    <nav className="py-4 md:py-6 relative z-50">
      <div className="flex items-center justify-between relative">
        {/* Logo with fixed dimensions and placeholder */}
        <div className="flex items-center h-[40px] md:h-[50px] w-[120px] md:w-[200px] relative">
          {/* Logo placeholder to prevent layout shift */}
          <div 
            className={`absolute inset-0 bg-[#001428]/30 rounded-md transition-opacity duration-300 ${logoLoaded ? 'opacity-0' : 'opacity-100'}`}
          ></div>
          
          <Image 
            src="/img/logo123.png" 
            alt="Logo" 
            width={200}
            height={50}
            className="h-full w-full object-contain"
            priority={true}
            onLoad={() => setLogoLoaded(true)}
          />
        </div>
        
        {/* Mobile Menu Button */}
        <div className="block lg:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor" 
              className="w-6 h-6"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex gap-8 xl:gap-12 items-center">
          <NavLink active={pathname === '/'} href="/">Presale</NavLink>
          <NavLink href="#token-cta-section">Buy $SHARK</NavLink>
          <NavLink href="#tokenomics-section">Tokenomics</NavLink>
          <NavLink active={pathname === '/whitepaper'} href="/whitepaper">Whitepaper</NavLink>
          <NavLink href="https://lshark.net">Gamefi</NavLink>
        </div>
        
        {/* Connect Wallet Button - Desktop */}
        <div className="hidden lg:block">
          <CustomWalletButton />
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#001428]/95 backdrop-blur-md z-50 py-5 px-4 mt-2 rounded-lg border border-[#0194FE]/30 shadow-lg">
          <div className="flex flex-col space-y-5">
            <NavLink active={pathname === '/'} href="/">Presale</NavLink>
            <NavLink href="#token-cta-section">Buy $SHARK</NavLink>
            <NavLink href="#tokenomics-section">Tokenomics</NavLink>
            <NavLink active={pathname === '/whitepaper'} href="/whitepaper">Whitepaper</NavLink>
            <NavLink href="https://lshark.net">Gamefi</NavLink>
            
            {/* Mobile Connect Wallet Button */}
            <div className="mt-4">
              <CustomWalletButton />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}