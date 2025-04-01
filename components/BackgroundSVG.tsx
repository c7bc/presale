import React from "react";

interface BackgroundSVGProps {
  className?: string;
  position?: "left" | "right";
}

export default function BackgroundSVG({ className, position = "left" }: BackgroundSVGProps) {
  return (
    <div className={`${className}`}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1067 386"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          left: position === "left" ? "6.97%" : "auto",
          right: position === "right" ? "6.97%" : "auto",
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
        width="100%"
        height="100%"
        viewBox="0 0 1223 391"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{
          position: "absolute",
          left: position === "left" ? "0.6%" : "auto",
          right: position === "right" ? "0.6%" : "auto",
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
  );
}