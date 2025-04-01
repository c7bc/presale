"use client";

import React, { useState } from "react";
import Header from "@/components/header";

export default function Home() {
  // Valores iniciais dos ângulos
  const initialAngleY = -35; // Inclinação lateral inicial (eixo Y)
  const initialAngleX = 10; // Inclinação vertical inicial (eixo X)

  // Estados para controlar os ângulos dinamicamente
  const [angleY, setAngleY] = useState(initialAngleY);
  const [angleX, setAngleX] = useState(initialAngleX);

  // Função para quando o mouse entra (hover)
  const handleMouseEnter = () => {
    setAngleY(-5); // Muda suavemente para -5
    setAngleX(2); // Muda suavemente para 2
  };

  // Função para quando o mouse sai
  const handleMouseLeave = () => {
    setAngleY(initialAngleY); // Volta suavemente para -35
    setAngleX(initialAngleX); // Volta suavemente para 10
  };

  // Cálculo dinâmico da borda direita (mantido dinâmico para efeito visual)
  const borderRightWidth =
    Math.abs(angleY) > 0 ? `${Math.abs(angleY) / 2}px` : "10px";
  const borderRightColor = angleY < 0 ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.2)";

  // A borda esquerda será mais clara para simular iluminação (mantido dinâmico)
  const borderLeftColor = "rgba(0,0,0,0.2)";
  const borderLeftWidth =
    angleY > 0
      ? `${Math.abs(angleY) / 2}px`
      : `${Math.max(2, 10 - Math.abs(angleY) / 5)}px`;

  return (
    <div className="min-h-screen max-w-7xl mx-auto px-4 relative">
      {/* First blur effect */}
      <div className="absolute w-[593px] h-[652px] left-[-700px] top-[-400px] blur-[100px] rotate-[6.58deg] bg-gradient-to-br from-[#0194FE] to-transparent opacity-40"></div>

      {/* SVG-like light effect - positioned to cover full screen width */}
      <div
        className="fixed w-screen h-screen left-1/2 top-0 -translate-x-1/2 overflow-hidden opacity-90 pointer-events-none"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,3,9,0.6) 17.5%, rgba(1,43,90,0.85) 48.5%, rgba(1,148,254,0.6) 72%, rgba(4,34,107,0.3) 83.3%)",
          maskImage:
            "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top, rgba(255,255,255,0.8) 30%, transparent 80%)",
        }}
      ></div>

      <Header />
      <div>
        <div className="absolute top-[400px] left-0 w-full h-full">
          <svg
            width="1067"
            height="386"
            viewBox="0 0 1067 386"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: "absolute",
              left: "6.97%",
              right: "28.15%",
              top: "19.3%",
              bottom: "76.83%",
            }}
          >
            <path
              opacity="0.4"
              d="M1065.23 3.80248C979.423 40.1589 939.183 6.78171 858.287 21.1484C789.851 33.3021 740.28 56.5693 699.241 82.2464C626.195 127.949 634.824 189.366 553.249 226.797C468.98 265.478 431.098 201.18 345.293 237.537C259.489 273.893 231.116 225.516 145.311 261.872C59.5069 298.229 87.8802 346.606 2.07584 382.963"
              stroke="url(#paint0_linear_7_3568)"
              strokeWidth="7"
              strokeMiterlimit="10"
            />
            <defs>
              <linearGradient
                id="paint0_linear_7_3568"
                x1="-127.493"
                y1="494.948"
                x2="927.374"
                y2="-349.189"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.113648" stopColor="#1D6D6A" stopOpacity="0" />
                <stop
                  offset="0.428631"
                  stopColor="#17504D"
                  stopOpacity="0.44"
                />
                <stop offset="0.544629" stopColor="#63BDB9" />
                <stop
                  offset="0.702365"
                  stopColor="#38928E"
                  stopOpacity="0.55"
                />
                <stop offset="0.860994" stopColor="#217A76" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <svg
            width="1223"
            height="391"
            viewBox="0 0 1223 391"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: "absolute",
              left: "0.6%",
              right: "32.16%",
              top: "10.46%",
              bottom: "79.39%",
            }}
          >
            <path
              opacity="0.4"
              d="M2.94075 387.18C73.167 358.379 86.1671 306.829 182.8 287.952C274.272 270.046 310.419 398.295 446.14 356.447C533.707 329.448 519.528 249.804 619.173 217.723C716.084 186.509 779.095 285.189 875.138 245.801C971.18 206.413 957.472 75.1849 1046.57 26.4214C1125.43 -16.7428 1178.88 15.8575 1221.41 24.8505"
              stroke="url(#paint0_linear_7_3567)"
              strokeWidth="8"
              strokeMiterlimit="10"
            />
            <defs>
              <linearGradient
                id="paint0_linear_7_3567"
                x1="112.852"
                y1="538.852"
                x2="950.027"
                y2="-345.161"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.181413" stopColor="#004DF4" stopOpacity="0" />
                <stop offset="0.461957" stopColor="#004DF4" />
                <stop offset="0.742141" stopColor="#26DDFF" />
                <stop offset="0.89353" stopColor="#26DDFF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute top-[20px] left-[900px] w-full h-full">
          <svg
            width="1067"
            height="386"
            viewBox="0 0 1067 386"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: "absolute",
              left: "6.97%",
              right: "28.15%",
              top: "19.3%",
              bottom: "76.83%",
            }}
          >
            <path
              opacity="0.4"
              d="M1065.23 3.80248C979.423 40.1589 939.183 6.78171 858.287 21.1484C789.851 33.3021 740.28 56.5693 699.241 82.2464C626.195 127.949 634.824 189.366 553.249 226.797C468.98 265.478 431.098 201.18 345.293 237.537C259.489 273.893 231.116 225.516 145.311 261.872C59.5069 298.229 87.8802 346.606 2.07584 382.963"
              stroke="url(#paint0_linear_7_3568)"
              strokeWidth="7"
              strokeMiterlimit="10"
            />
            <defs>
              <linearGradient
                id="paint0_linear_7_3568"
                x1="-127.493"
                y1="494.948"
                x2="927.374"
                y2="-349.189"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.113648" stopColor="#1D6D6A" stopOpacity="0" />
                <stop
                  offset="0.428631"
                  stopColor="#17504D"
                  stopOpacity="0.44"
                />
                <stop offset="0.544629" stopColor="#63BDB9" />
                <stop
                  offset="0.702365"
                  stopColor="#38928E"
                  stopOpacity="0.55"
                />
                <stop offset="0.860994" stopColor="#217A76" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
          <svg
            width="1223"
            height="391"
            viewBox="0 0 1223 391"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{
              position: "absolute",
              left: "0.6%",
              right: "32.16%",
              top: "10.46%",
              bottom: "79.39%",
            }}
          >
            <path
              opacity="0.4"
              d="M2.94075 387.18C73.167 358.379 86.1671 306.829 182.8 287.952C274.272 270.046 310.419 398.295 446.14 356.447C533.707 329.448 519.528 249.804 619.173 217.723C716.084 186.509 779.095 285.189 875.138 245.801C971.18 206.413 957.472 75.1849 1046.57 26.4214C1125.43 -16.7428 1178.88 15.8575 1221.41 24.8505"
              stroke="url(#paint0_linear_7_3567)"
              strokeWidth="8"
              strokeMiterlimit="10"
            />
            <defs>
              <linearGradient
                id="paint0_linear_7_3567"
                x1="112.852"
                y1="538.852"
                x2="950.027"
                y2="-345.161"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.181413" stopColor="#004DF4" stopOpacity="0" />
                <stop offset="0.461957" stopColor="#004DF4" />
                <stop offset="0.742141" stopColor="#26DDFF" />
                <stop offset="0.89353" stopColor="#26DDFF" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Loan text - positioned to extreme left of screen / Deixar comentado por enquanto. */}
        {/* <h1
          className="font-poppins italic font-light text-[230px] leading-[345px] absolute top-[173px] opacity-[0.06]"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 43.67%, rgba(255, 255, 255, 0) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textFillColor: "transparent",
            left: "calc(-50vw + 50%)",
          }}
        >
          Loan
        </h1> */}

        {/* Shark text - positioned to extreme left of screen / Deixar comentado por enquanto. */}
        {/* <h1
          className="font-poppins italic font-light text-[230px] leading-[345px] absolute top-[418px] opacity-[0.06]"
          style={{
            background:
              "linear-gradient(180deg, #FFFFFF 43.67%, rgba(255, 255, 255, 0) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textFillColor: "transparent",
            left: "calc(-50vw + 100%)",
          }}
        >
          Shark
        </h1> */}

        <h1 className="absolute left-0 top-[280px] font-bold text-[144px] leading-[174px] text-white">
          LoanShark
        </h1>
        <h2 className="absolute left-0 top-[450px] font-bold text-[64px] leading-none text-white">
          JOIN THE FUTURE <br /> OF DEFI GAME
        </h2>
        <div className="absolute w-[541px] h-[4px] left-0 top-[600px] rounded-[23.5px] shadow-[0px_16px_30px_#003861] bg-gradient-to-r from-[rgba(0,195,253,0.02)] via-[#00C3FD] via-[#0194FE] to-[rgba(1,148,254,0)]"></div>

        {/* Button with light effect */}
        <div className="absolute w-[210px] h-[48px] left-0 top-[646px]">
          {/* Light/glow effect */}
          <div className="absolute -z-10 w-[160px] h-10 left-5 bottom-[-5px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>

          {/* Button */}
          <button className="w-full h-full flex items-center justify-center rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-lg font-bold font-poppins">
            BUY $SHARK NOW
          </button>
        </div>
        {/* Phone wrapper com perspectiva 3D */}
        <div
          className="absolute right-0 top-[200px] z-10"
          style={{ perspective: "1000px" }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Softer blue glow behind phone */}
          <div className="absolute -z-10 w-[330px] h-[620px] -left-5 -top-3 bg-[#0155AE] opacity-15 rounded-[60px] blur-xl"></div>

          {/* Bottom shadow - agora com valor fixo */}
          <div
            className="absolute -z-10 w-[260px] h-[30px] left-[20px] bottom-[-20px] bg-black opacity-30 rounded-full blur-lg"
            style={{
              transform: `translateX(${-70}px) translateY(${20}px)`,
            }}
          ></div>

          {/* Ambient light reflection */}
          <div className="absolute -z-10 w-[180px] h-[180px] left-[150px] top-[-80px] bg-[#0176CA] opacity-12 rounded-full blur-2xl"></div>

          {/* Main phone body com rotação 3D e transição mais suave */}
          <div
            className="relative w-[300px] h-[600px] bg-blue-900 rounded-[40px] shadow-[0_10px_40px_-5px_rgba(0,30,60,0.7)] flex items-center justify-center overflow-hidden backdrop-blur-sm"
            style={{
              transform: `rotateY(${angleY}deg) rotateX(${angleX}deg)`,
              transformStyle: "preserve-3d",
              transition: "all 1.5s ease",
              borderRight: `${borderRightWidth} solid ${borderRightColor}`,
              borderLeft: `${borderLeftWidth} solid ${borderLeftColor}`,
              borderTop: "10px solid rgba(0,0,0,0.2)",
              borderBottom: "10px solid rgba(0,0,0,0.2)",
              boxShadow:
                "0 5px 40px -12px rgba(1, 148, 254, 0.5), inset 0 1px 20px rgba(255, 255, 255, 0.15)",
            }}
          >
            {/* Screen */}
            <div
              className="w-[270px] h-[570px] bg-black rounded-[30px] flex items-center justify-center"
              style={{
                boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.8)",
                transformStyle: "preserve-3d",
              }}
            >
              <span
                className="text-white text-xl"
                style={{
                  transform: "translateZ(1px)",
                  transformStyle: "preserve-3d",
                }}
              >
                Tela do celular <br /> com pre-sale <br />
                personalizável 🤙 <br />
                com css purão.
              </span>
            </div>

            {/* Top speaker */}
            <div
              className="absolute top-3 w-16 h-2 bg-blue-700 rounded-full"
              style={{ transformStyle: "preserve-3d" }}
            ></div>

            {/* Light reflection on glass */}
            <div
              className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white to-transparent opacity-[0.03] rounded-t-[30px]"
              style={{ transformStyle: "preserve-3d" }}
            ></div>

            {/* Home button */}
            <div
              className="absolute bottom-4 w-10 h-10 bg-blue-800 rounded-full border-2 border-blue-700"
              style={{
                boxShadow:
                  "inset 0 -2px 3px rgba(0,0,0,0.2), 0 1px 2px rgba(255,255,255,0.1)",
                transformStyle: "preserve-3d",
              }}
            ></div>

            {/* Side button */}
            <div
              className="absolute -right-[12px] top-[140px] w-[3px] h-[50px] bg-blue-700 rounded-l-none rounded-r-md"
              style={{ transformStyle: "preserve-3d" }}
            ></div>

            {/* Volume buttons */}
            <div
              className="absolute -left-[12px] top-[120px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
              style={{ transformStyle: "preserve-3d" }}
            ></div>
            <div
              className="absolute -left-[12px] top-[160px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
              style={{ transformStyle: "preserve-3d" }}
            ></div>
          </div>

          
        </div>
      </div>
    </div>
  );
}
