"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Reusable Button Component
const Button = ({ children, gradient = false, className = '', onClick }: {
  children: React.ReactNode; 
  gradient?: boolean; 
  className?: string; 
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
}) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-[23.5px] font-bold text-white transition-all ${
      gradient 
        ? 'bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2]' 
        : 'border-2 border-[#0194FE]'
    } ${className}`}
  >
    {children}
  </button>
);

// Reusable NavLink Component
const NavLink = ({ href = '#', active = false, children }: {
  href: string; 
  active?: boolean; 
  children: React.ReactNode;
}) => (
  <div className="relative">
    <Link href={href}>
      <span className={`text-base font-normal transition-colors ${active ? 'text-white' : 'text-white/50 hover:text-white/80'}`}>
        {children}
      </span>
    </Link>
    {active && (
      <div className="w-11 h-0.5 absolute left-0.5 top-[37px] bg-gradient-to-r from-[#00C3FD] to-[#0194FE] rounded-full shadow-[0px_16px_30px_#003861]"></div>
    )}
  </div>
);

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  return (
    <nav className="py-4 md:py-6 relative">
      <div className="flex items-center justify-between relative">
        {/* Logo */}
        <div className="flex items-center">
          <Image 
            src="/img/logo.png" 
            alt="Logo" 
            width={150}
            height={150}
            className="h-auto w-[120px] md:w-[200px]"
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
          <NavLink active={true} href="#">Page 1</NavLink>
          <NavLink href="#">Page 2</NavLink>
          <NavLink href="#">Page 3</NavLink>
          <NavLink href="#">Page 4</NavLink>
        </div>
        
        {/* Connect Wallet Button - Desktop */}
        <div className="hidden lg:block relative">
          <div className="absolute -z-10 w-[140px] h-10 right-5 bottom-[-10px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>
          
          <div className="flex h-12 border-2 border-[#0194FE] rounded-[23.5px] overflow-hidden">
            <div className="px-4 xl:px-10 flex items-center justify-center">
              <span className="text-white text-sm xl:text-lg font-bold whitespace-nowrap">Connected</span>
            </div>
            <div className="px-3 xl:px-5 flex items-center justify-center rounded-l-4xl bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2]">
              <span className="text-white text-sm xl:text-lg font-bold whitespace-nowrap">Connect wallet</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#001428]/95 backdrop-blur-md z-50 py-5 px-4 mt-2 rounded-lg border border-[#0194FE]/30 shadow-lg">
          <div className="flex flex-col space-y-5">
            <NavLink active={true} href="#">Page 1</NavLink>
            <NavLink href="#">Page 2</NavLink>
            <NavLink href="#">Page 3</NavLink>
            <NavLink href="#">Page 4</NavLink>
            
            {/* Mobile Connect Wallet Button */}
            <div className="mt-4">
              <div className="relative">
                <div className="absolute -z-10 w-[140px] h-10 left-5 bottom-[-10px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>
                <Button gradient={true} className="w-full">
                  Connect Wallet
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}