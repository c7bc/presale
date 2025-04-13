import React from "react";

interface CTAButtonProps {
  text: string;
  className?: string;
  onClick?: () => void;
}

export default function CTAButton({ text, className = "", onClick}: CTAButtonProps) {
  return (
    <div className={`relative w-full max-w-[210px] h-12 ${className}`}>
      {/* Light/glow effect */}
      <div className="absolute -z-10 w-[80%] h-10 left-[10%] bottom-[-5px] blur-xl bg-[#0194FE] opacity-40 rounded-full"></div>

      {/* Button */}
      <button
      onClick={onClick}
       className="w-full h-full flex items-center justify-center rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold font-poppins cursor-pointer">
        {text}
      </button>
    </div>
  );
}