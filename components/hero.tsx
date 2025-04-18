import React from "react";
import BackgroundSVG from "./BackgroundSVG";
import Phone3D from "./Phone3D";
import CTAButton from "./CTAButton";
import { PresaleData } from "@/hooks/usePresaleData";

interface HeroProps {
  presaleData: PresaleData;
  isAuthenticated?: boolean;
  userTokens?: number;
  whitelistStatus?: {
    verified: boolean;
    message: string;
  } | null;
  isLoadingWhitelist?: boolean;
  checkWhitelistStatus?: () => Promise<any>;
  initialChecksDone?: boolean; // Nova propriedade adicionada
  onPurchaseComplete?: (forceRefresh?: boolean) => Promise<void>; // Propriedade adicional
}

export default function Hero({
  presaleData,
  isAuthenticated = false,
  userTokens = 0,
  whitelistStatus = null,
  isLoadingWhitelist = false,
  checkWhitelistStatus,
  initialChecksDone = false, // Valor padrão para a nova propriedade
  onPurchaseComplete
}: HeroProps) {
  const handleScrollToTokenCTA = () => {
    const tokenCTASection = document.getElementById("token-cta-section");
    if (tokenCTASection) {
      tokenCTASection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Verificamos se o usuário está na whitelist (se autenticado e verificado)
  const isWhitelisted = isAuthenticated && whitelistStatus?.verified === true;
  
  return (
    <section className="relative w-full min-h-[calc(100vh-80px)] py-2 md:py-16">
      
      {/* Background SVGs */}
      <div className="absolute top-[40%] left-0 w-full h-[400px] pointer-events-none hidden md:block">
        <BackgroundSVG position="left" />
      </div>
      <div className="absolute top-[10%] left-[900px] w-full h-[400px] pointer-events-none hidden md:block">
        <BackgroundSVG position="right" />
      </div>

      {/* First word - positioned to extreme left of screen */}
      <h1
        className="font-poppins italic font-light text-[230px] leading-[345px] absolute top-0 opacity-[0.06] pointer-events-none hidden md:block"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 43.67%, rgba(255, 255, 255, 0) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          left: "calc(-50vw + 50%)",
          zIndex: 0,
          paddingRight: "100px", 
          width: "max-content", 
          overflow: "visible", 
        }}
      >
        Yield
      </h1>

      {/* Second word - positioned to extreme left of screen */}
      <h1
        className="font-poppins italic font-light text-[230px] leading-[345px] absolute top-[200px] opacity-[0.06] pointer-events-none hidden md:block"
        style={{
          background:
            "linear-gradient(180deg, #FFFFFF 43.67%, rgba(255, 255, 255, 0) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          left: "calc(-50vw + 100%)",
          zIndex: 0,
          paddingRight: "100px",
          width: "max-content",
          overflow: "visible",
        }}
      >
        Future
      </h1>

      {/* Content Container */}
      <div className="container mx-auto px-4 h-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 md:gap-8 h-full items-center">
          {/* Text Content */}
          <div className="flex flex-col space-y-2 md:space-y-4 pt-0 md:pt-4">
            <h1 className="font-bold text-4xl md:text-7xl lg:text-9xl text-white leading-tight">
              LoanShark
            </h1>
            <h2 className="font-bold text-xl md:text-4xl lg:text-6xl text-white leading-tight">
              JOIN THE FUTURE <br className="hidden md:block" /> OF DEFI GAMING
            </h2>

            <div className="w-full max-w-[541px] h-[4px] rounded-[23.5px] shadow-[0px_16px_30px_#003861] bg-gradient-to-r from-[rgba(0,195,253,0.02)] via-[#00C3FD] to-[rgba(1,148,254,0)]"></div>

            <div className="pt-4 md:pt-8">
              <CTAButton 
                text="BUY $SHARK NOW" 
                onClick={handleScrollToTokenCTA}
              />
            </div>
          </div>

          {/* Phone Display - Passando a nova propriedade initialChecksDone */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-[300px]">
              <Phone3D 
                presaleData={presaleData} 
                isAuthenticated={isAuthenticated}
                userTokens={userTokens}
                whitelistStatus={whitelistStatus}
                isLoadingWhitelist={isLoadingWhitelist}
                checkWhitelistStatus={checkWhitelistStatus}
                initialChecksDone={initialChecksDone}
                onPurchaseComplete={onPurchaseComplete}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}