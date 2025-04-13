import React, { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
};

export const GlassCard = ({ children, className = "" }: GlassCardProps) => {
  return (
    <div className={`relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-6 md:p-8 mb-12 hover:border-[#26DDFF]/30 transition-all duration-300 group ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#0194FE]/5 to-[#26DDFF]/5 rounded-[30px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="absolute -right-20 -bottom-20 w-40 h-40 bg-[#0194FE]/10 rounded-full blur-[80px]"></div>
      <div className="relative z-10">{children}</div>
    </div>
  );
};

type SectionTitleProps = {
  icon: ReactNode;
  title: string;
};

export const SectionTitle = ({ icon, title }: SectionTitleProps) => {
  return (
    <div className="flex items-center mb-6">
      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mr-4 flex-shrink-0">
        {icon}
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-white">{title}</h2>
    </div>
  );
};

type FeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  return (
    <div className="bg-[rgba(16,38,68,0.7)] backdrop-blur-lg p-6 rounded-xl border border-white/10 hover:border-[#26DDFF]/40 transition-all duration-300 group/card">
      <div className="bg-gradient-to-r from-[#0194FE]/30 to-[#26DDFF]/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
        {React.isValidElement(icon) 
          ? React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
              className: "w-6 h-6 text-[#26DDFF] group-hover/card:text-white transition-colors duration-300"
            })
          : icon
        }
      </div>
      <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
      <p className="text-white/70">{description}</p>
    </div>
  );
};

type WideFeatureCardProps = {
  icon: ReactNode;
  title: string;
  description: string;
};

export const WideFeatureCard = ({ icon, title, description }: WideFeatureCardProps) => {
  return (
    <div className="flex bg-[rgba(16,38,68,0.7)] backdrop-blur-lg p-6 rounded-xl border border-white/10 hover:border-[#26DDFF]/40 transition-all duration-300 group/card">
      <div className="bg-gradient-to-r from-[#0194FE]/30 to-[#26DDFF]/20 w-12 h-12 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
        {React.isValidElement(icon) 
          ? React.cloneElement(icon as React.ReactElement<{ className?: string }>, {
              className: "w-6 h-6 text-[#26DDFF] group-hover/card:text-white transition-colors duration-300"
            })
          : icon
        }
      </div>
      <div>
        <h3 className="text-white font-bold text-xl mb-2">{title}</h3>
        <p className="text-white/70">{description}</p>
      </div>
    </div>
  );
};

export const GlassInfoBox = ({ children }: { children: ReactNode }) => {
  return (
    <div className="mt-6 p-4 bg-[rgba(1,148,254,0.1)] border border-[#0194FE]/20 rounded-lg backdrop-blur-md">
      {children}
    </div>
  );
};