import React, { useState, useEffect } from "react";
import CTAButton from "./CTAButton";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import BorderBoxSVG from "./BorderBoxSVG";
import AbstractBackground from "./AbstractBackground";

export default function TokenPresale() {
  // Contador regressivo
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    // Data de término da primeira fase (exemplo: 30 dias a partir de agora)
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 30);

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
  }, []);

  // Função para renderizar cada unidade de tempo com círculo decorativo
  const TimeUnit = ({ value, label }) => (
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
        <AbstractBackground className="-translate-x-3/4" />
      {/* Left glowing ball */}
      <div 
        className="fixed left-[-400px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15"
        style={{
          width: "700px",
          height: "700px",
          background: "radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(150px)",
        }}
      />

      {/* Right glowing ball */}
      <div 
        className="fixed right-[-1000px] top-[30%] transform -translate-y-1/2 z-0 opacity-20"
        style={{
          width: "1600px",
          height: "900px",
          background: "radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      {/* Conteúdo principal */}
      <div className="container mx-auto px-4 relative z-10">
        {/* Título centralizado */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">
          $SHARK TOKEN PRESALE
        </h2>

        {/* Painel de informações com efeito glassmorphism */}
        <div className="max-w-4xl mx-auto">
          <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8 md:p-12">
            {/* <BorderBoxSVG
              className="absolute top-0 left-0 w-full h-full"
              padding={20}
              radius={30}
              strokeWidth={3}
              startColor="#004DF4"
              endColor="#26DDFF"
            /> */}

            <div className="relative z-10">
              {/* Preço atual */}
              <div className="text-center mb-12">
                <h3 className="text-xl text-white/80 mb-2">Current Price</h3>
                <div className="text-4xl md:text-5xl font-bold text-white">
                  $0.0023
                </div>
                <p className="text-[#26DDFF] mt-2 text-lg">
                  Phase 1 Ending Soon
                </p>
              </div>

              {/* Contagem regressiva */}
              <div className="flex justify-center flex-wrap mb-12">
                <TimeUnit value={timeRemaining.days} label="Days" />
                <TimeUnit value={timeRemaining.hours} label="Hours" />
                <TimeUnit value={timeRemaining.minutes} label="Minutes" />
                <TimeUnit value={timeRemaining.seconds} label="Seconds" />
              </div>

              {/* Texto com gatilho mental */}
              <p className="text-center text-lg text-white/90 mb-10 max-w-2xl mx-auto">
                Don&apos;t miss out on the opportunity to secure your $SHARK tokens at the current price. 
                Prices will increase when the timer reaches zero!
              </p>

              {/* Botão CTA */}
              <div className="flex justify-center">
                <CTAButton text="BUY $SHARK" className="mx-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}