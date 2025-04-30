"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useWallet } from "@solana/wallet-adapter-react";
import { useAuth } from "../hooks/useAuth";

// Reusable NavLink Component
const NavLink = ({
  href = "#",
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <Link href={href}>
    <span className="text-base font-normal text-white/70 hover:text-white transition-colors">
      {children}
    </span>
  </Link>
);

// Social Media Icon Component
const SocialIcon = ({
  href = "#",
  icon,
  label,
}: {
  href: string;
  icon: React.ReactElement;
  label: string;
}) => (
  <a
    href={href}
    className="group flex flex-col items-center justify-center"
    aria-label={label}
  >
    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center transition-transform transform group-hover:scale-110">
      {icon}
    </div>
    <span className="mt-1 text-xs text-white/70 group-hover:text-white">
      {label}
    </span>
  </a>
);

export default function Footer() {
  const { wallet, publicKey, disconnect, connect } = useWallet();
  const { authenticate, clearAuth } = useAuth();
  const [connected, setConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState("");

  // Format wallet address for display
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

  // Handle wallet connection
  const handleConnectWallet = async () => {
    if (connected && publicKey) {
      // First clear the auth token, then disconnect wallet
      await clearAuth();
      await disconnect();
    } else if (wallet) {
      try {
        await connect();
        await authenticate();
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    } else {
      // Show wallet selection modal
      document
        .querySelector(".wallet-adapter-button")
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }
  };

  return (
    <footer className="relative mt-20">
      {/* Main Footer Content - With Background */}
      <div className="relative pt-16 pb-10 bg-[#001428] w-screen left-1/2 -translate-x-1/2 before:absolute before:top-0 before:left-0 before:right-0 before:h-[2px] before:bg-gradient-to-r before:from-[#000618] before:via-[#00C3FD] before:to-[#000618]">
        {/* Constrained width container for content */}
        <div className="container mx-auto max-w-7xl px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4">
            {/* Logo & Description */}
            <div className="col-span-1">
              <Image
                src="/img/logo.png"
                alt="Logo"
                width={180}
                height={60}
                className="h-auto w-[150px] md:w-[180px]"
              />
              <p className="text-white/60 mt-4 max-w-sm">
                LoanShark is a revolutionary DeFi gaming ecosystem built on
                Solana, combining decentralized finance with gaming mechanics.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="col-span-1">
              <h3 className="text-white text-xl font-bold mb-6">Quick Links</h3>
              <nav className="flex flex-col space-y-4">
                <NavLink href="/">Presale</NavLink>
                <NavLink href="#token-cta-section">Buy $SHARK</NavLink>
                <NavLink href="#tokenomics-section">Tokenomics</NavLink>
                <NavLink href="/whitepaper">Whitepaper</NavLink>
                <NavLink href="https://lshark.net">Gamefi</NavLink>
              </nav>
            </div>

            {/* Connect & Social */}
            <div className="col-span-1 flex flex-col">
              <h3 className="text-white text-xl font-bold mb-6">
                Connect With Us
              </h3>

              {/* Connect Wallet Button */}
              <div className="mb-8 max-w-[220px]">
                <div className="relative">
                  <div className="absolute -z-10 w-[140px] h-10 right-8 bottom-[-8px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>
                  <button
                    onClick={handleConnectWallet}
                    className="w-full px-6 py-3 rounded-[23.5px] font-bold text-white bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] hover:shadow-lg hover:shadow-[#0194FE]/30 transition-all"
                  >
                    {connected ? walletAddress : "Connect Wallet"}
                  </button>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex space-x-5">
                <SocialIcon
                  href="https://discord.gg/lshark"
                  label="Discord"
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.608c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.08zm-4.632 15.672c2.652-.084 3.672-1.824 3.672-1.824 0-3.864-1.728-6.996-1.728-6.996-1.728-1.296-3.372-1.26-3.372-1.26l-.168.192c2.04.624 2.988 1.524 2.988 1.524-1.248-.684-2.472-1.02-3.612-1.152-.864-.096-1.692-.072-2.424.024l-.204.024c-.42.036-1.44.192-2.724.756-.444.204-.708.348-.708.348s.996-.948 3.156-1.572l-.12-.144s-1.644-.036-3.372 1.26c0 0-1.728 3.132-1.728 6.996 0 0 1.008 1.74 3.66 1.824 0 0 .444-.54.804-.996-1.524-.456-2.1-1.416-2.1-1.416l.336.204.048.036.047.027.014.006.047.027c.3.168.6.3.876.408.492.192 1.08.384 1.764.516.9.168 1.956.228 3.108.012.564-.096 1.14-.264 1.74-.516.42-.156.888-.384 1.38-.708 0 0-.6.984-2.172 1.428.36.456.792.972.792.972zm-5.58-5.604c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332.012-.732-.54-1.332-1.224-1.332zm4.38 0c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332 0-.732-.54-1.332-1.224-1.332z" />
                    </svg>
                  }
                />

                <SocialIcon
                  href="https://x.com/loansharksol"
                  label="Twitter"
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  }
                />

                <SocialIcon
                  href="https://t.me/loansharksol"
                  label="Telegram"
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.614 7.287l-1.838 8.67c-.128.604-.47.755-.99.47l-2.802-2.064-1.35 1.297c-.15.144-.277.263-.566.263l.198-2.848 5.15-4.65c.225-.203-.05-.316-.347-.112L7.5 12.656l-2.37-.963c-.513-.208-.525-.524.11-.77l9.24-3.56c.428-.16.802.104.734.924z" />
                    </svg>
                  }
                />

                <SocialIcon
                  href="mailto:support@lshark.net"
                  label="Email"
                  icon={
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z" />
                    </svg>
                  }
                />
              </div>
            </div>
          </div>

          {/* Policy Links */}
          <div className="mt-12 pt-6 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex space-x-6">
                <Link
                  href="/terms"
                  className="text-white/50 text-sm hover:text-white/80"
                >
                  Terms of Service
                </Link>
                <Link
                  href="/privacy"
                  className="text-white/50 text-sm hover:text-white/80"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar - Full Width, outside of container */}
      <div className="absolute left-1/2 -translate-x-1/2 w-screen">
        <div className="relative w-full h-[30px] flex items-center justify-center">
          <svg
            width="100%"
            height="30"
            viewBox="0 0 1788 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0"
          >
            <path
              d="M1773 0H15C6.71573 0 0 6.71573 0 15C0 23.2843 6.71573 30 15 30H1773C1781.28 30 1788 23.2843 1788 15C1788 6.71573 1781.28 0 1773 0Z"
              fill="url(#paint0_linear_7_5475)"
            />
            <defs>
              <linearGradient
                id="paint0_linear_7_5475"
                x1="24.6621"
                y1="29.9992"
                x2="1774.64"
                y2="29.9992"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.00952238" stopColor="#000618" />
                <stop offset="0.468638" stopColor="#00C3FD" />
                <stop offset="1" stopColor="#000618" />
              </linearGradient>
            </defs>
          </svg>
          <p className="text-white/80 text-xs z-10 font-semibold text-center">
            © {new Date().getFullYear()} LoanShark. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
