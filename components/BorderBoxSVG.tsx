import React, { useId } from "react";

interface BorderBoxSVGProps {
  width?: number | string;
  height?: number | string;
  radius?: number;
  padding?: number;
  startColor?: string;
  endColor?: string;
  strokeWidth?: number;
  className?: string;
}

export default function BorderBoxSVG({
  width = "100%",
  height = "100%",
  radius = 30,
  padding = 20,
  startColor = "#004DF4",
  endColor = "#26DDFF",
  strokeWidth = 3,
  className = "",
}: BorderBoxSVGProps) {
  // Generate a stable unique ID for the gradient
  const uniqueId = useId();
  const gradientId = `gradient_${uniqueId}`;

  return (
    <svg
      className={`pointer-events-none ${className}`}
      width={width}
      height={height}
      viewBox={`0 0 ${typeof width === "number" ? width : 500} ${typeof height === "number" ? height : 580}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="30%"
          y1="-30%"
          x2="70%"
          y2="110%"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.303689" stopColor={startColor} stopOpacity="1" />
          <stop offset="0.422945" stopColor={startColor} stopOpacity="0.1" />
          <stop offset="0.499089" stopColor={startColor} stopOpacity="0.1" />
          <stop offset="0.649516" stopColor={endColor} stopOpacity="0.1" />
          <stop offset="0.953267" stopColor={endColor} stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect
        x={padding}
        y={padding}
        width={`calc(100% - ${padding * 2}px)`}
        height={`calc(100% - ${padding * 2}px)`}
        rx={radius}
        ry={radius}
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeMiterlimit="10"
        fill="none"
      />
    </svg>
  );
}