import React, { useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import BorderBoxSVG from "./BorderBoxSVG";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import Image from "next/image";

interface AboutUsProps {
  userTokens?: number; // The number of tokens the user has purchased
  isAuthenticated?: boolean; // Whether the user is authenticated
}

export default function AboutUs({ userTokens = 0, isAuthenticated = false }: AboutUsProps) {
  const [mounted, setMounted] = useState(false);
  const [localTokens, setLocalTokens] = useState<number>(userTokens);

  useEffect(() => {
    setMounted(true);
    
    // Se não estiver autenticado, pode tentar buscar tokens do localStorage
    if (!isAuthenticated) {
      try {
        const storedTokens = localStorage.getItem('userTokens');
        if (storedTokens) {
          console.log("AboutUs: Loading tokens from localStorage:", storedTokens);
          setLocalTokens(Number(storedTokens));
        }
      } catch (error) {
        console.error("Error reading from localStorage:", error);
      }
    } else {
      // Se estiver autenticado, use os tokens da prop
      setLocalTokens(userTokens);
    }
  }, [isAuthenticated, userTokens]);

  // Atualiza localTokens quando userTokens mudar
  useEffect(() => {
    setLocalTokens(userTokens);
  }, [userTokens]);

  const handleScrollToTokenCTA = () => {
    const tokenCTASection = document.getElementById("token-cta-section");
    if (tokenCTASection) {
      tokenCTASection.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Formata os tokens apenas se houver tokens para exibir
  const formattedTokens = localTokens > 0 ? localTokens.toLocaleString() : "0";

  return (
    <div className="relative w-full min-h-screen">
      {/* Container para alinhar elementos na mesma altura */}
      <div className="relative z-10 container mx-auto px-4 pt-[100px] sm:pt-[150px] md:pt-[200px]">
        <div className="flex flex-col lg:flex-row justify-between items-center lg:items-start gap-8 lg:gap-12">
          
          {/* Smart contract card - responsive width */}
          <div className="relative box-border w-full max-w-[500px] h-[580px] bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] md:rounded-[50px] border border-white/10 mb-8 lg:mb-0">
            {/* SVG com padding interno */}
            <BorderBoxSVG
              className="absolute top-0 left-0 w-full h-full"
              padding={20}
              radius={30}
              strokeWidth={3}
              startColor="#004DF4"
              endColor="#26DDFF"
            />

            {/* Conteúdo do painel - alterado baseado no estado de autenticação */}
            <div className="relative z-10 p-6 sm:p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-semibold text-white mt-4 text-center">
                {isAuthenticated ? "Your $SHARK Tokens" : "Join the Community"}
              </h2>
              <div className="text-white/90 text-center">
                {isAuthenticated ? (
                  // Conteúdo quando usuário está autenticado
                  <p className="mb-6 font-bold text-lg">
                    <span className="text-gray-500"> total owned: </span> 
                    <span className="text-[#26DDFF]">{formattedTokens}</span>
                  </p>
                ) : (
                  // Conteúdo quando usuário NÃO está autenticado
                  <p className="mb-6 font-bold text-lg">
                    <span className="text-gray-500"> Presale Status: </span> 
                    <span className="text-[#26DDFF]">Active</span>
                  </p>
                )}

                {/* Container for circle and decorative SVG elements */}
                <div className="flex justify-center mb-20">
                  <div className="relative mt-20">
                    <DecorativeCircleSVG
                      circleSize={127}
                      svgScale={1.63}
                      topPosition="43%"
                      leftPosition="38%"
                      primaryStartColor="#004DF4"
                      primaryEndColor="#26DDFF"
                      secondaryStartColor="#26BAD8"
                      secondaryEndColor="#1C3D71"
                      circleStartColor="#11639D"
                      circleEndColor="rgba(255, 255, 255, 0)"
                    />

                    {/* Shark SVG with drop shadow */}
                    {mounted && (
                      <div 
                        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20"
                        style={{
                          filter: "drop-shadow(0px 0px 15px rgba(38, 221, 255, 0.5))"
                        }}
                      >
                        <Image
                          src="/img/logo2.png"
                          alt="Shark Logo"
                          width={80}
                          height={80}
                          className="w-full h-full"
                          priority
                        />
                      </div>
                    )}
                  </div>
                </div>

                <CTAButton 
                  text={isAuthenticated ? "BUY MORE $SHARK" : "START BUYING"} 
                  className="mx-auto" 
                  onClick={handleScrollToTokenCTA}
                />
              </div>
            </div>
          </div>

          {/* Conteúdo da seção About Us - responsive padding & width */}
          <div className="w-full max-w-full lg:max-w-xl px-4 md:px-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 md:mb-8 text-center lg:text-left">
              ABOUT $SHARK®
            </h2>
            <div className="text-center lg:text-left">
              <p className="text-base sm:text-lg text-white/90 mb-6">
                Secure your $SHARK tokens today and position yourself at the
                forefront of the most thrilling DeFi gaming ecosystem on Solana.
                Early adopters always reap the greatest rewards, and this is
                your chance to get ahead before the competition catches on. The
                clock is ticking, and every moment you wait is a missed
                opportunity.
              </p>
              <p className="text-base sm:text-lg text-white/90 mb-6">
                By joining now, you unlock exclusive earning potential with
                unparalleled rewards designed to maximize your gains. Our
                ecosystem is built for players and investors who demand the
                best—seamless gameplay, high-yield opportunities, and a thriving
                community of like-minded pioneers. The earlier you enter, the
                greater your advantage.
              </p>
              <p className="text-base sm:text-lg text-white/100 mb-6 uppercase font-bold">
                <span className="text-[#0194FE]/100">Don&lsquo;t wait - </span>{" "}
                secure your $SHARK tokens now and take your place in the future
                of DeFi gaming. The best rewards go to those who act first.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}