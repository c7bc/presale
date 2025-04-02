import React, { useId } from "react";

interface DecorativeCircleSVGProps {
  circleSize?: number;
  svgScale?: number;
  topPosition?: string;
  leftPosition?: string;
  primaryStartColor?: string;
  primaryEndColor?: string;
  secondaryStartColor?: string;
  secondaryEndColor?: string;
  circleStartColor?: string;
  circleEndColor?: string;
  className?: string;
}

export default function DecorativeCircleSVG({
  circleSize = 127,
  svgScale = 1.63,
  topPosition = "43%",
  leftPosition = "38%",
  primaryStartColor = "#004DF4",
  primaryEndColor = "#26DDFF",
  secondaryStartColor = "#26BAD8",
  secondaryEndColor = "#1C3D71",
  circleStartColor = "#11639D",
  circleEndColor = "rgba(255, 255, 255, 0)",
  className = "",
}: DecorativeCircleSVGProps) {
  const svgWidth = `calc(${circleSize}px * ${svgScale})`;
  const svgHeight = `calc(${circleSize}px * ${svgScale * 0.9})`;

  // Generate stable unique IDs for the gradient definitions
  const uniqueId = useId();
  const paint0Id = `paint0_linear_${uniqueId}`;
  const paint1Id = `paint1_linear_${uniqueId}`;
  const paint2Id = `paint2_linear_${uniqueId}`;
  const paint3Id = `paint3_linear_${uniqueId}`;

  return (
    <div className={`relative ${className}`}>
      {/* Decorative SVG positioned around the circle */}
      <svg
        style={{
          position: "absolute",
          width: svgWidth,
          height: svgHeight,
          top: topPosition,
          left: leftPosition,
          transform: "translate(-50%, -50%)", // Center on the circle
        }}
        viewBox="0 0 206 185"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M118.964 19C166.461 19 204.964 58.0297 204.964 106.175C204.964 135.972 190.216 162.278 167.716 178"
          stroke={`url(#${paint0Id})`}
          strokeWidth="2"
          strokeMiterlimit="10"
        />
        <path
          d="M171.964 178.303C171.964 175.227 169.544 172.809 166.464 172.809C163.384 172.809 160.964 175.227 160.964 178.303C160.964 181.379 163.384 183.797 166.464 183.797C169.544 184.016 171.964 181.379 171.964 178.303Z"
          fill="#2C3D4C"
          stroke={`url(#${paint1Id})`}
          strokeMiterlimit="10"
        />
        <path
          d="M75.4852 180.731C33.7959 156.661 19.437 103.483 43.4139 61.9542C58.253 36.2521 84.2981 21.0355 111.877 18.8761"
          stroke={`url(#${paint2Id})`}
          strokeWidth="2"
          strokeMiterlimit="10"
        />
        <path
          d="M106.83 17.7687C105.292 20.4329 106.179 23.7362 108.846 25.2762C111.514 26.8162 114.818 25.9329 116.356 23.2687C117.895 20.6044 117.007 17.3011 114.34 15.7611C111.783 14.0308 108.368 15.1044 106.83 17.7687Z"
          fill="#2C3D4C"
          stroke={`url(#${paint3Id})`}
          strokeMiterlimit="10"
        />
        <defs>
          <linearGradient
            id={paint0Id}
            x1="162.238"
            y1="-53.7385"
            x2="281.742"
            y2="123.009"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.303689" stopColor={primaryStartColor} stopOpacity="0" />
            <stop offset="0.422945" stopColor={primaryStartColor} stopOpacity="0.4" />
            <stop offset="0.499089" stopColor={primaryStartColor} />
            <stop offset="0.649516" stopColor={primaryEndColor} />
            <stop offset="0.953267" stopColor={primaryEndColor} stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={paint1Id}
            x1="160.03"
            y1="178.335"
            x2="191.003"
            y2="178.733"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={secondaryStartColor} />
            <stop offset="0.803412" stopColor={secondaryEndColor} />
          </linearGradient>
          <linearGradient
            id={paint2Id}
            x1="1.27787"
            y1="221.544"
            x2="-12.1455"
            y2="8.30883"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0.303689" stopColor={primaryStartColor} stopOpacity="0" />
            <stop offset="0.422945" stopColor={primaryStartColor} stopOpacity="0.4" />
            <stop offset="0.674376" stopColor={primaryStartColor} />
            <stop offset="0.89827" stopColor="#0194FE" />
          </linearGradient>
          <linearGradient
            id={paint3Id}
            x1="191.419"
            y1="38.6639"
            x2="90.5571"
            y2="7.87748"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={secondaryStartColor} />
            <stop offset="0.803412" stopColor="#0194FE" />
          </linearGradient>
        </defs>
      </svg>

      {/* Center blue circle */}
      <div
        className="rounded-full opacity-40 relative z-10"
        style={{
          width: `${circleSize}px`,
          height: `${circleSize}px`,
          background: `radial-gradient(circle, ${circleStartColor} 0%, ${circleEndColor} 99%)`,
        }}
      ></div>
    </div>
  );
}