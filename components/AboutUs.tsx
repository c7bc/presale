import React from "react";
import AbstractBackground from "./AbstractBackground";
import CTAButton from "./CTAButton";
import BorderBoxSVG from "./BorderBoxSVG";
import DecorativeCircleSVG from "./DecorativeCircleSVG";

export default function AboutUs() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Fundo abstrato como componente separado e alinhado à direita */}
      <AbstractBackground className="translate-x-1/4" />

      {/* Left glowing ball - with much larger blur and behind everything */}
      <div 
        className="fixed left-[-500px] top-1/2 transform -translate-y-1/2 z-[-1] opacity-15"
        style={{
          width: "800px",
          height: "800px",
          background: "radial-gradient(circle, rgba(0,77,244,0.6) 0%, rgba(38,221,255,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(150px)",
        }}
      />

      {/* Right glowing ball - positioned at extreme right */}
      <div 
        className="fixed right-[-1000px] top-[70%] transform -translate-y-1/2 z-0 opacity-20"
        style={{
          width: "1600px",
          height: "900px",
          background: "radial-gradient(circle, rgba(38,221,255,0.6) 0%, rgba(0,77,244,0.3) 40%, rgba(4,34,107,0) 70%)",
          borderRadius: "50%",
          filter: "blur(100px)",
        }}
      />

      {/* Container para alinhar elementos na mesma altura */}
      <div className="relative z-10 container mx-auto px-4 pt-[200px]">
        <div className="flex flex-col md:flex-row justify-between items-start">
          <div className="relative box-border w-[500px] h-[580px] bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[50px] border border-white/10 mb-8 md:mb-0">
            {/* SVG com padding interno */}
            <BorderBoxSVG
              className="absolute top-0 left-0 w-full h-full"
              padding={20}
              radius={30}
              strokeWidth={3}
              startColor="#004DF4"
              endColor="#26DDFF"
            />

            {/* Conteúdo do painel */}
            <div className="relative z-10 p-12">
              <h2 className="text-4xl md:text-3xl font-semibold text-white mb-4 text-center">
                Smart contract #1
              </h2>
              <div className="text-white/90 text-center">
                <p className="mb-6 font-bold text-lg">
                  <span className="text-gray-500"> from </span> SolanaNetwork
                </p>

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
                  </div>
                </div>

                <CTAButton text="BUY $SHARK" className="mx-auto" />
              </div>
            </div>
          </div>

          {/* Conteúdo da seção About Us - alinhado à direita */}
          <div className="w-full max-w-xl pr-4 md:pr-8 lg:pr-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 text-left">
              ABOUT $SHARK®
            </h2>
            <div className="text-left">
              <p className="text-lg text-white/90 mb-6">
                Secure your $SHARK tokens today and position yourself at the
                forefront of the most thrilling DeFi gaming ecosystem on Solana.
                Early adopters always reap the greatest rewards, and this is
                your chance to get ahead before the competition catches on. The
                clock is ticking, and every moment you wait is a missed
                opportunity.
              </p>
              <p className="text-lg text-white/90 mb-6">
                By joining now, you unlock exclusive earning potential with
                unparalleled rewards designed to maximize your gains. Our
                ecosystem is built for players and investors who demand the
                best—seamless gameplay, high-yield opportunities, and a thriving
                community of like-minded pioneers. The earlier you enter, the
                greater your advantage.
              </p>
              <p className="text-lg text-white/100 mb-6 uppercase font-bold">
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