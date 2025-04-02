"use client"

import React, { useState, useEffect, useRef, useId } from "react";
import { ChevronDown } from "lucide-react";

interface PieChartSegment {
  id: string
  label: string
  value: number
  color: string
  hoverColor?: string
  description?: string
}

interface PieChartProps {
  data: PieChartSegment[]
  size?: number
  innerRadius?: number
  outerRadius?: number
  className?: string
  showLabels?: boolean
  showLegend?: boolean
  showTooltip?: boolean
  showTotal?: boolean
  animate?: boolean
  animationDuration?: number
  onSegmentClick?: (segment: PieChartSegment) => void
  title?: string
  subtitle?: string
}

export default function PieChart({
  data,
  size = 400,
  innerRadius = 0,
  outerRadius,
  className = "",
  showLabels = true,
  showLegend = true,
  showTooltip = true,
  showTotal = true,
  animate = true,
  animationDuration = 1000,
  onSegmentClick,
  title,
  subtitle,
}: PieChartProps) {
  const [activeSegment, setActiveSegment] = useState<string | null>(null)
  const [tooltipContent, setTooltipContent] = useState<{ content: string; x: number; y: number } | null>(null)
  const [animationProgress, setAnimationProgress] = useState(animate ? 0 : 1)
  const svgRef = useRef<SVGSVGElement>(null)
  const chartId = useId();

  const calculatedOuterRadius = outerRadius || size / 2 - 10
  const center = size / 2
  const totalValue = data.reduce((sum, segment) => sum + segment.value, 0)

  // Animation effect
  useEffect(() => {
    if (!animate) return

    let start: number | null = null
    const step = (timestamp: number) => {
      if (!start) start = timestamp
      const progress = Math.min((timestamp - start) / animationDuration, 1)
      setAnimationProgress(progress)

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }, [animate, animationDuration])

  // Calculate segments
  const segments = calculateSegments(data, totalValue, center, innerRadius, calculatedOuterRadius, animationProgress)

  // Handle tooltip positioning
  const handleMouseMove = (e: React.MouseEvent, segment: PieChartSegment) => {
    if (!showTooltip) return

    const svgRect = svgRef.current?.getBoundingClientRect()
    if (!svgRect) return

    const x = e.clientX - svgRect.left
    const y = e.clientY - svgRect.top

    const percentage = Math.round((segment.value / totalValue) * 100)
    setTooltipContent({
      content: `${segment.label}: ${segment.value.toLocaleString()} (${percentage}%)${segment.description ? `\n${segment.description}` : ""}`,
      x,
      y,
    })
  }

  const handleMouseLeave = () => {
    setTooltipContent(null)
    setActiveSegment(null)
  }

  return (
    <div className={`relative flex flex-col items-center ${className} z-50`}>
      {title && <h3 className="text-xl font-semibold mb-2 text-white">{title}</h3>}
      {subtitle && <p className="text-sm text-white/70 mb-4">{subtitle}</p>}

      {/* Removed glassmorphism container, pie chart is now directly rendered */}
      <div className="relative z-50">
        {/* Blur glow effects behind chart */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full z-[-1]"
          style={{
            background: "radial-gradient(circle, rgba(0,148,254,0.15) 0%, rgba(38,221,255,0.05) 60%, rgba(16,38,68,0) 80%)",
            filter: "blur(25px)",
          }}
        />
        
        <svg ref={svgRef} width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
          <defs>
            {/* Gradient definitions for the pie segments */}
            {segments.map((segment) => (
              <linearGradient
                key={`gradient-${segment.id}`}
                id={`segment-gradient-${segment.id}-${chartId}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
                gradientTransform={`rotate(${Math.round((segment.midAngle * 180) / Math.PI)})`}
              >
                <stop offset="0%" stopColor={segment.data.color} stopOpacity="0.9" />
                <stop offset="100%" stopColor={segment.data.color} stopOpacity="0.6" />
              </linearGradient>
            ))}
            <linearGradient id={`border-gradient-${chartId}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00C3FD" />
              <stop offset="100%" stopColor="#0194FE" />
            </linearGradient>

            {/* Glow filter */}
            <filter id={`glow-${chartId}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Segments */}
          {segments.map((segment) => (
            <g
              key={segment.id}
              onMouseEnter={() => setActiveSegment(segment.id)}
              onMouseLeave={handleMouseLeave}
              onMouseMove={(e) => handleMouseMove(e, segment.data)}
              onClick={() => onSegmentClick?.(segment.data)}
              className="cursor-pointer"
            >
              <path
                d={segment.path}
                fill={`url(#segment-gradient-${segment.id}-${chartId})`}
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="1"
                filter={activeSegment === segment.id ? `url(#glow-${chartId})` : ''}
                className="transition-all duration-300 hover:opacity-95"
                style={{
                  transform: activeSegment === segment.id
                    ? `translate(${Math.cos(segment.midAngle) * 10}px, ${Math.sin(segment.midAngle) * 10}px)`
                    : "translate(0, 0)",
                }}
              />

              {/* Connection lines from segment to label */}
              {showLabels && (
                <g className="z-50">
                  {/* Inner circle marker */}
                  <circle
                    cx={segment.innerPoint.x}
                    cy={segment.innerPoint.y}
                    r={3}
                    fill={segment.data.color}
                    stroke="#102644"
                    strokeWidth={1}
                    className={`transition-all duration-300 ${
                      activeSegment === segment.id ? "opacity-100" : "opacity-70"
                    }`}
                  />

                  {/* Connection line from segment to label - shortened distance */}
                  <path
                    d={`M ${segment.innerPoint.x} ${segment.innerPoint.y} 
                        L ${segment.labelPosition.circleX} ${segment.labelPosition.circleY}`}
                    stroke={segment.data.color}
                    strokeWidth={1.5}
                    fill="none"
                    className={`transition-all duration-300 ${
                      activeSegment === segment.id ? "opacity-100" : "opacity-50"
                    }`}
                    strokeDasharray={activeSegment === segment.id ? "0" : "3,2"}
                  />

                  {/* Label background with glassmorphism */}
                  <g 
                    className={`transition-all duration-300 ${
                      activeSegment === segment.id ? "opacity-100" : "opacity-80"
                    }`}
                  >
                    <rect
                      x={segment.labelPosition.x - segment.labelPosition.width / 2}
                      y={segment.labelPosition.y - 13}
                      width={segment.labelPosition.width}
                      height={segment.labelPosition.height}
                      rx={12}
                      ry={12}
                      fill="#102644"
                      fillOpacity="0.85"
                      stroke={`url(#border-gradient-${chartId})`}
                      strokeWidth={1.5}
                      className="backdrop-blur-sm"
                    />

                    {/* Outer circle marker */}
                    <circle
                      cx={segment.labelPosition.circleX}
                      cy={segment.labelPosition.circleY}
                      r={4}
                      fill="#102644"
                      stroke={`url(#border-gradient-${chartId})`}
                      strokeWidth={1.5}
                    />

                    <text
                      x={segment.labelPosition.x}
                      y={segment.labelPosition.y + 4}
                      textAnchor="middle"
                      fill="white"
                      fontSize="12"
                      fontWeight="500"
                      className="text-xs"
                    >
                      {segment.data.label}
                    </text>
                  </g>
                </g>
              )}
            </g>
          ))}

          {/* Center circle for donut chart with glassmorphism effect */}
          {innerRadius > 0 && (
            <circle 
              cx={center} 
              cy={center} 
              r={innerRadius} 
              fill="#102644" 
              fillOpacity="0.75"
              stroke="rgba(0,195,253,0.2)" 
              strokeWidth="1"
              className="backdrop-blur-sm"
            />
          )}

          {/* Total in the center */}
          {showTotal && innerRadius > 0 && (
            <g>
              <text x={center} y={center - 10} textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
                Total
              </text>
              <text x={center} y={center + 15} textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">
                {totalValue.toLocaleString()}
              </text>
            </g>
          )}
        </svg>

        {/* Tooltip with glassmorphism - wider and with z-50 */}
        {tooltipContent && (
          <div
            className="absolute bg-[rgba(16,38,68,0.85)] text-white p-3 rounded-md text-sm shadow-lg z-50 pointer-events-none whitespace-pre-wrap min-w-[250px] backdrop-blur-sm border border-[#0194FE]/30"
            style={{
              left: `${tooltipContent.x + 10}px`,
              top: `${tooltipContent.y + 10}px`,
            }}
          >
            {tooltipContent.content}
          </div>
        )}
      </div>

      {/* Legend with glassmorphism */}
      {showLegend && (
        <div className="mt-6 w-full max-w-md">
          <div className="bg-[rgba(16,38,68,0.6)] backdrop-blur-md rounded-lg p-4 border border-white/5">
            <div className="flex justify-between items-center mb-2">
              <h4 className="text-white font-medium">Legend</h4>
              <ChevronDown className="h-4 w-4 text-gray-400" />
            </div>
            <div className="space-y-2">
              {data.map((segment) => (
                <div
                  key={segment.id}
                  className={`flex items-center p-2 rounded-md transition-colors ${
                    activeSegment === segment.id ? "bg-[rgba(16,38,68,0.8)]" : ""
                  }`}
                  onMouseEnter={() => setActiveSegment(segment.id)}
                  onMouseLeave={() => setActiveSegment(null)}
                >
                  <div className="w-4 h-4 rounded-sm mr-3" style={{ backgroundColor: segment.color }} />
                  <span className="text-white text-sm">{segment.label}</span>
                  <span className="ml-auto text-gray-300 text-sm">{segment.value.toLocaleString()}</span>
                  <span className="ml-2 text-gray-400 text-xs">{Math.round((segment.value / totalValue) * 100)}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Helper function to calculate pie segments
function calculateSegments(
  data: PieChartSegment[],
  totalValue: number,
  center: number,
  innerRadius: number,
  outerRadius: number,
  animationProgress: number,
) {
  let currentAngle = -Math.PI / 2 // Start from the top (12 o'clock position)

  return data.map((segment) => {
    const angle = (segment.value / totalValue) * Math.PI * 2 * animationProgress
    const startAngle = currentAngle
    const endAngle = currentAngle + angle
    const midAngle = startAngle + angle / 2

    // Calculate path for the segment
    const startX = center + Math.cos(startAngle) * outerRadius
    const startY = center + Math.sin(startAngle) * outerRadius
    const endX = center + Math.cos(endAngle) * outerRadius
    const endY = center + Math.sin(endAngle) * outerRadius

    const largeArcFlag = angle > Math.PI ? 1 : 0

    let path

    if (innerRadius > 0) {
      // Donut segment
      const innerStartX = center + Math.cos(startAngle) * innerRadius
      const innerStartY = center + Math.sin(startAngle) * innerRadius
      const innerEndX = center + Math.cos(endAngle) * innerRadius
      const innerEndY = center + Math.sin(endAngle) * innerRadius

      path = [
        `M ${innerStartX} ${innerStartY}`,
        `L ${startX} ${startY}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
        `L ${innerEndX} ${innerEndY}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArcFlag} 0 ${innerStartX} ${innerStartY}`,
        "Z",
      ].join(" ")
    } else {
      // Regular pie segment
      path = [
        `M ${center} ${center}`,
        `L ${startX} ${startY}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
        "Z",
      ].join(" ")
    }

    // Calculate a point inside the segment for the line to start from - moved further from center
    const innerPoint = {
      x: center + Math.cos(midAngle) * (innerRadius > 0 ? innerRadius + 35 : outerRadius * 0.7),
      y: center + Math.sin(midAngle) * (innerRadius > 0 ? innerRadius + 35 : outerRadius * 0.7),
    }

    // Define custom positions based on segment ID with full control over positioning
    // This gives complete control over each label's position with x, y offsets
    const customPositions: Record<string, {
      labelMultiplier?: number,  // Base distance from center (multiplier of outerRadius)
      circleOffset?: number,     // Circle offset from outerRadius (in pixels)
      offsetX?: number,          // Additional X offset for BOTH label and connector (legacy)
      offsetY?: number,          // Additional Y offset for BOTH label and connector (legacy)
      cardOffsetX?: number,      // Move ONLY the label card horizontally, not the connector
      cardOffsetY?: number,      // Move ONLY the label card vertically, not the connector
      customX?: number,          // Absolute X position (if you want to specify exact coordinates)
      customY?: number,          // Absolute Y position (if you want to specify exact coordinates)
      customCircleX?: number,    // Absolute X position for the circle connector
      customCircleY?: number     // Absolute Y position for the circle connector
    }> = {
      "presale": { 
        labelMultiplier: 1.5, 
        circleOffset: 50,
        offsetY: -10,     // Move up by 10px
        cardOffsetY: 15  // Move ONLY the card down by 15px
      },
      "reserve": { 
        labelMultiplier: 1.3, 
        circleOffset: 55,
        offsetX: 12,     // Move right by 12px
        cardOffsetY: 30  // Move ONLY the card down by 15px
      },
      "development": { 
        labelMultiplier: 1.45, 
        circleOffset: 50,
        offsetY: -5,      // Move up by 5px
      },
      "exchange": { 
        labelMultiplier: 1.7, 
        circleOffset: 60,
        offsetX: -20,     // Move left by 20px
        cardOffsetY: 10
      },
      "marketing": { 
        labelMultiplier: 1.8, 
        circleOffset: 60,
        offsetX: -30,     // Move left by 25px
        cardOffsetY: 50
      },
      "rewards": { 
        labelMultiplier: 1.5, 
        circleOffset: 60,
        offsetY: 15      // Move down by 15px
      },
    };

    // Get custom position for this segment or use defaults
    const position = customPositions[segment.id] || { 
      labelMultiplier: 1.5, 
      circleOffset: 45 
    };

    // Calculate base positions using angle and distance
    let labelX, labelY, circleX, circleY;

    // If custom absolute positions are provided, use them directly
    if (position.customX !== undefined && position.customY !== undefined) {
      labelX = position.customX;
      labelY = position.customY;
    } else {
      // Otherwise calculate based on angle and multiplier
      const labelRadius = outerRadius * (position.labelMultiplier || 1.5);
      labelX = center + Math.cos(midAngle) * labelRadius;
      labelY = center + Math.sin(midAngle) * labelRadius;
      
      // Apply general offsets if provided (these affect both label and connector line)
      if (position.offsetX) labelX += position.offsetX;
      if (position.offsetY) labelY += position.offsetY;
      
      // Apply card-specific offsets (these affect only the card, not the connector)
      if (position.cardOffsetX) labelX += position.cardOffsetX;
      if (position.cardOffsetY) labelY += position.cardOffsetY;
    }

    // Do the same for circle position
    if (position.customCircleX !== undefined && position.customCircleY !== undefined) {
      circleX = position.customCircleX;
      circleY = position.customCircleY;
    } else {
      // Calculate circle position based on angle and offset
      circleX = center + Math.cos(midAngle) * (outerRadius + (position.circleOffset || 45));
      circleY = center + Math.sin(midAngle) * (outerRadius + (position.circleOffset || 45));
      
      // Apply ONLY the general offsets to the circle (not the card-specific offsets)
      if (position.offsetX) circleX += position.offsetX * 0.7; // Scale down offset for circle
      if (position.offsetY) circleY += position.offsetY * 0.7; // to maintain line aesthetics
      
      // Important: Do NOT apply cardOffsetX/Y to the circle position
    }

    // Changed to always use middle anchor for centered text
    const labelPosition = {
      x: labelX,
      y: labelY,
      circleX: circleX,
      circleY: circleY,
      anchor: "middle",
      // Increased label box width
      width: segment.label.length * 10 + 40,  // Width for better text display
      height: 24,
    }

    currentAngle = endAngle

    return {
      id: segment.id,
      path,
      innerPoint,
      labelPosition,
      data: segment,
      midAngle, // Add midAngle to use for the hover effect
    }
  })
}