import React, { useId } from "react";

interface BorderedRectangleSVGProps {
  width?: number;
  height?: number;
  className?: string;
  rx?: number;
  ry?: number;
  strokeWidth?: number;
  padding?: number;
  radius?: number;
  startColor?: string;
  endColor?: string;
  gradientColors?: {
    color1: string;
    opacity1: number;
    color2: string;
    opacity2: number;
    color3?: string;
    opacity3?: number;
  };
}

const BorderedRectangleSVG: React.FC<BorderedRectangleSVGProps> = ({
  width = 500,
  height = 580,
  className = "",
  rx = 30,
  ry = 30,
  strokeWidth = 3,
  padding = 20,
  radius,
  startColor,
  endColor,
  gradientColors = {
    color1: "#004DF4",
    opacity1: 1,
    color2: "#004DF4", 
    opacity2: 0.1,
    color3: "#26DDFF",
    opacity3: 1,
  },
}) => {
  // Use React's useId hook for stable IDs
  const uniqueId = useId();
  const gradientId = `bordered-rectangle-gradient-${uniqueId}`;

  const viewBoxWidth = width;
  const viewBoxHeight = height;
  const innerWidth = width - padding * 2;
  const innerHeight = height - padding * 2;

  // Use provided radius if available
  const finalRx = radius || rx;
  const finalRy = radius || ry;

  // Use custom colors if provided
  if (startColor) {
    gradientColors.color1 = startColor;
  }
  if (endColor) {
    gradientColors.color3 = endColor;
  }

  return (
    <svg
      className={`absolute top-0 left-0 w-full h-full pointer-events-none ${className}`}
      viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="142.5"
          y1="-178.5"
          x2="371.297"
          y2="409.906"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0.303689" stopColor={gradientColors.color1} stopOpacity={gradientColors.opacity1} />
          <stop
            offset="0.422945"
            stopColor={gradientColors.color2}
            stopOpacity={gradientColors.opacity2}
          />
          <stop
            offset="0.499089"
            stopColor={gradientColors.color2}
            stopOpacity={gradientColors.opacity2}
          />
          <stop
            offset="0.649516"
            stopColor={gradientColors.color3 || gradientColors.color2}
            stopOpacity={gradientColors.opacity2}
          />
          <stop 
            offset="0.953267" 
            stopColor={gradientColors.color3 || gradientColors.color2} 
            stopOpacity={gradientColors.opacity3 || gradientColors.opacity1} 
          />
        </linearGradient>
      </defs>
      <rect
        x={padding}
        y={padding}
        width={innerWidth}
        height={innerHeight}
        rx={finalRx}
        ry={finalRy}
        stroke={`url(#${gradientId})`}
        strokeWidth={strokeWidth}
        strokeMiterlimit="10"
        fill="none"
      />
    </svg>
  );
};

export default BorderedRectangleSVG;