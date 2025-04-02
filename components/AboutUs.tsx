import React from "react";
import AbstractBackground from "./AbstractBackground";
import CTAButton from "./CTAButton";

export default function AboutUs() {
  return (
    <div className="relative w-full min-h-screen">
      {/* Fundo abstrato como componente separado e alinhado à direita */}
      <AbstractBackground className="translate-x-1/4" />

      {/* Container para alinhar elementos na mesma altura */}
      <div className="relative z-10 container mx-auto px-4 pt-[200px]">
        <div className="flex flex-col md:flex-row justify-between items-start">
          <div className="relative box-border w-[500px] h-[580px] bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[50px] border border-white/10 mb-8 md:mb-0">
            {/* SVG com padding interno */}
            <svg
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              viewBox="0 0 500 580"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="paint0_linear"
                  x1="142.5"
                  y1="-178.5"
                  x2="371.297"
                  y2="409.906"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0.303689" stopColor="#004DF4" stopOpacity="1" />
                  <stop
                    offset="0.422945"
                    stopColor="#004DF4"
                    stopOpacity="0.1"
                  />
                  <stop
                    offset="0.499089"
                    stopColor="#004DF4"
                    stopOpacity="0.1"
                  />
                  <stop
                    offset="0.649516"
                    stopColor="#26DDFF"
                    stopOpacity="0.1"
                  />
                  <stop offset="0.953267" stopColor="#26DDFF" stopOpacity="1" />
                </linearGradient>
              </defs>
              {/* Ajustando para um padding interno de 20px */}
              <rect
                x="20"
                y="20"
                width="460"
                height="540"
                rx="30"
                ry="30"
                stroke="url(#paint0_linear)"
                strokeWidth="3"
                strokeMiterlimit="10"
                fill="none"
              />
            </svg>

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
                    {/* Decorative SVG positioned around the circle */}
                    <svg
                      style={{
                        position: "absolute",
                        width: "calc(127px * 1.63)",  // Scale relative to circle size
                        height: "calc(127px * 1.45)", // Scale relative to circle size
                        top: "43%",
                        left: "38%",
                        transform: "translate(-50%, -50%)" // Center on the circle
                      }}
                      viewBox="0 0 206 185"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M118.964 19C166.461 19 204.964 58.0297 204.964 106.175C204.964 135.972 190.216 162.278 167.716 178"
                        stroke="url(#paint0_linear_1_455)"
                        strokeWidth="2"
                        strokeMiterlimit="10"
                      />
                      <path
                        d="M171.964 178.303C171.964 175.227 169.544 172.809 166.464 172.809C163.384 172.809 160.964 175.227 160.964 178.303C160.964 181.379 163.384 183.797 166.464 183.797C169.544 184.016 171.964 181.379 171.964 178.303Z"
                        fill="#2C3D4C"
                        stroke="url(#paint1_linear_1_455)"
                        strokeMiterlimit="10"
                      />
                      <path
                        d="M75.4852 180.731C33.7959 156.661 19.437 103.483 43.4139 61.9542C58.253 36.2521 84.2981 21.0355 111.877 18.8761"
                        stroke="url(#paint2_linear_1_455)"
                        strokeWidth="2"
                        strokeMiterlimit="10"
                      />
                      <path
                        d="M106.83 17.7687C105.292 20.4329 106.179 23.7362 108.846 25.2762C111.514 26.8162 114.818 25.9329 116.356 23.2687C117.895 20.6044 117.007 17.3011 114.34 15.7611C111.783 14.0308 108.368 15.1044 106.83 17.7687Z"
                        fill="#2C3D4C"
                        stroke="url(#paint3_linear_1_455)"
                        strokeMiterlimit="10"
                      />
                      <defs>
                        <linearGradient
                          id="paint0_linear_1_455"
                          x1="162.238"
                          y1="-53.7385"
                          x2="281.742"
                          y2="123.009"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop
                            offset="0.303689"
                            stopColor="#004DF4"
                            stopOpacity="0"
                          />
                          <stop
                            offset="0.422945"
                            stopColor="#004DF4"
                            stopOpacity="0.4"
                          />
                          <stop offset="0.499089" stopColor="#004DF4" />
                          <stop offset="0.649516" stopColor="#26DDFF" />
                          <stop
                            offset="0.953267"
                            stopColor="#26DDFF"
                            stopOpacity="0"
                          />
                        </linearGradient>
                        <linearGradient
                          id="paint1_linear_1_455"
                          x1="160.03"
                          y1="178.335"
                          x2="191.003"
                          y2="178.733"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#26BAD8" />
                          <stop offset="0.803412" stopColor="#1C3D71" />
                        </linearGradient>
                        <linearGradient
                          id="paint2_linear_1_455"
                          x1="1.27787"
                          y1="221.544"
                          x2="-12.1455"
                          y2="8.30883"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop
                            offset="0.303689"
                            stopColor="#004DF4"
                            stopOpacity="0"
                          />
                          <stop
                            offset="0.422945"
                            stopColor="#004DF4"
                            stopOpacity="0.4"
                          />
                          <stop offset="0.674376" stopColor="#004DF4" />
                          <stop offset="0.89827" stopColor="#0194FE" />
                        </linearGradient>
                        <linearGradient
                          id="paint3_linear_1_455"
                          x1="191.419"
                          y1="38.6639"
                          x2="90.5571"
                          y2="7.87748"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop stopColor="#26BAD8" />
                          <stop offset="0.803412" stopColor="#0194FE" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Center blue circle */}
                    <div
                      className="w-[127px] h-[127px] rounded-full opacity-40 relative z-10"
                      style={{
                        background:
                          "radial-gradient(circle, #11639D 0%, rgba(255, 255, 255, 0) 99%)",
                      }}
                    ></div>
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