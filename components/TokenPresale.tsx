import React, { useState, useEffect } from "react";
// import CTAButton from "./CTAButton";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import { useWallet } from "@solana/wallet-adapter-react";
import { useAuth } from "../hooks/useAuth";
import { PresaleData } from "@/hooks/usePresaleData";

export default function TokenPresale({ presaleData }: { presaleData: PresaleData }) {
  const { wallet, publicKey, connect } = useWallet();
  const { authenticate } = useAuth();
  
  // Countdown timer
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Current price
  const currentPrice = presaleData?.currentPhase?.token_price || 0.01;
  
  // End date from presale data or fallback
  const endDateStr = presaleData?.currentPhase?.end_date || "";
  
  useEffect(() => {
    // Use end date from API data or default to 30 days from now
    const endDate = endDateStr ? new Date(endDateStr) : (() => {
      const date = new Date();
      date.setDate(date.getDate() + 30);
      return date;
    })();

    const timer = setInterval(() => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();

      if (difference <= 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeRemaining({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [endDateStr]);

  // Handle wallet connection
  const handleConnectWallet = async () => {
    if (wallet) {
      try {
        await connect();
        await authenticate();
      } catch (error) {
        console.error("Error connecting wallet:", error);
      }
    } else {
      // Show wallet selection modal
      document.querySelector('.wallet-adapter-button')?.dispatchEvent(
        new MouseEvent('click', { bubbles: true })
      );
    }
  };

  // Function to render each unit of time with circle decoration
  const TimeUnit = ({ value, label }: {value: number; label: string}) => (
    <div className="flex flex-col items-center mx-4">
      <div className="relative w-[90px] h-[90px] mb-2">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl font-bold text-white z-20">{value}</span>
        </div>
        <DecorativeCircleSVG
          circleSize={90}
          svgScale={1.3}
          topPosition="40%"
          leftPosition="40%"
          primaryStartColor="#004DF4"
          primaryEndColor="#26DDFF"
          secondaryStartColor="#26BAD8"
          secondaryEndColor="#1C3D71"
          circleStartColor="#11639D"
          circleEndColor="rgba(255, 255, 255, 0)"
        />
      </div>
      <span className="text-white/100 text-sm uppercase">{label}</span>
    </div>
  );

  return (
    <div className="relative w-full min-h-screen py-20">

      {/* Main content */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Centered title */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
          $SHARK TOKEN PRESALE
        </h2>

        {/* Information panel with glassmorphism effect */}
        <div className="max-w-4xl mx-auto">
          <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8 md:p-12">

            <div className="relative z-10">
              {/* Current price */}
              <div className="text-center mb-12">
                <h3 className="text-xl text-white/80 mb-2">Current Price</h3>
                <div className="text-4xl md:text-5xl font-bold text-white">
                  ${currentPrice}
                </div>
                <p className="text-[#26DDFF] mt-2 text-lg">
                  Phase {presaleData?.currentPhase?.phase_number || 1} Ending Soon
                </p>
              </div>

              {/* Countdown */}
              <div className="flex justify-center flex-wrap mb-12 gap-8">
                <TimeUnit value={timeRemaining.days} label="Days" />
                <TimeUnit value={timeRemaining.hours} label="Hours" />
                <TimeUnit value={timeRemaining.minutes} label="Minutes" />
                <TimeUnit value={timeRemaining.seconds} label="Seconds" />
              </div>

              {/* Text with mental trigger */}
              <p className="text-center text-lg text-white/90 mb-10 max-w-2xl mx-auto">
                Don&apos;t miss out on the opportunity to secure your $SHARK tokens at the current price. 
                Prices will increase when the timer reaches zero!
              </p>

              {/* CTA Button */}
              <div className="flex justify-center">
                <button 
                  onClick={handleConnectWallet}
                  className="px-8 py-4 rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-lg font-bold transition-all hover:shadow-lg hover:shadow-[#0194FE]/30"
                >
                  {publicKey ? "BUY MORE $SHARK" : "CONNECT WALLET"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}