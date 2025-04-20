"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  X,
  Zap,
  Target,
  Tag,
  Calendar,
  Shield,
  Gem,
  ExternalLink,
  Fingerprint,
  Copy,
  Clock
} from "lucide-react";
import BorderedRectangleSVG from "./BorderedRectangleSVG";

export interface NFTData {
  token_id: string;
  name: string;
  description: string;
  image_url: string;
  animation_url?: string;
  metadata_url?: string;
  level: number;
  value: number;
  lending_power: number;
  value_in_lshark: number;
  owner_wallet_address?: string;
  owner_id?: string;
  collection_id?: string;
  is_transferable: boolean;
  is_burnable: boolean;
  supply: number;
  attributes: { 
    type: string; 
    rarity: "common" | "uncommon" | "rare" | "epic" | "legendary";
    [key: string]: any;
  };
  properties: { 
    artist: string;
    [key: string]: any;
  };
  rarity_score: number;
  mint_date: string;
  last_transfer_date?: string;
  status: string;
  contract_address?: string;
  strength: number;
}

interface NFTModalProps {
  nft: NFTData | null;
  isOpen: boolean;
  onClose: () => void;
}

const NFTModal = ({ nft, isOpen, onClose }: NFTModalProps) => {
  const [mounted, setMounted] = useState(false);

  // Disable scrolling on the body when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    
    setMounted(true);
    
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen || !nft || !mounted) return null;

  const formatDate = (date?: string) => {
    if (!date) return "N/A";
    
    // Format date based on screen size
    const options: Intl.DateTimeFormatOptions = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    };
    
    return new Date(date).toLocaleDateString("en-US", options);
  };

  const getLevelColor = (level: number) => {
    const colors = {
      1: "from-emerald-500/20 to-emerald-700/20 border-emerald-500/30 text-emerald-400", // Common
      2: "from-blue-500/20 to-blue-700/20 border-blue-500/30 text-blue-400",             // Uncommon
      3: "from-purple-500/20 to-purple-700/20 border-purple-500/30 text-purple-400",     // Rare
      4: "from-yellow-500/20 to-yellow-700/20 border-yellow-500/30 text-yellow-400",     // Epic
      5: "from-red-500/20 to-red-700/20 border-red-500/30 text-red-400",                // Legendary
    };
    return colors[level as keyof typeof colors] || colors[1];
  };

  const getRarityColor = (rarity: string) => {
    const colors = {
      "common": "bg-[rgba(0,255,128,0.2)] text-green-400 border border-green-500/30",
      "uncommon": "bg-[rgba(0,128,255,0.2)] text-blue-400 border border-blue-500/30",
      "rare": "bg-[rgba(147,112,219,0.2)] text-purple-400 border border-purple-500/30",
      "epic": "bg-[rgba(255,215,0,0.2)] text-yellow-400 border border-yellow-500/30",
      "legendary": "bg-[rgba(255,0,0,0.2)] text-red-400 border border-red-500/30",
    };
    return colors[rarity as keyof typeof colors] || colors.common;
  };

  const truncateHash = (hash?: string, start = 6, end = 4) => {
    if (!hash || hash.length < start + end) return hash || "N/A";
    return `${hash.slice(0, start)}...${hash.slice(-end)}`;
  };

  const copyToClipboard = (text?: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
  };

  const modalContent = (
    <div className="fixed inset-0 bg-[rgba(0,13,28,0.95)] backdrop-blur-md z-[9999] flex items-center justify-center p-4 overflow-hidden">
      <div className="bg-gradient-to-br from-[rgba(40,100,151,0.27)] to-[rgba(16,38,68,0.6)] backdrop-blur-xl rounded-[30px] max-w-5xl w-full max-h-[90vh] border border-white/10 shadow-2xl shadow-[#0194FE]/20 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0194FE] opacity-20 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-[#26DDFF] opacity-10 rounded-full blur-[80px]"></div>
        </div>

        {/* Fixed Header */}
        <div className="sticky top-0 bg-[rgba(16,38,68,0.8)] backdrop-blur-lg border-b border-white/10 p-4 flex justify-between items-center z-10 shadow-md">
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-[#00C3FD] to-[#0194FE] rounded-lg p-2 mr-3">
              <Fingerprint className="h-5 w-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-white">NFT Details</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors bg-white/5"
            aria-label="Close"
          >
            <X className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-72px)] hide-scrollbar">
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column */}
            <div className="space-y-6 relative z-10">
              {/* NFT Image */}
              <div className="aspect-square rounded-2xl overflow-hidden border border-white/20 bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] shadow-lg shadow-[#0194FE]/10 group">
                {mounted && (
                  <Image
                    src={nft.image_url || '/placeholder.svg'}
                    alt={nft.name}
                    width={500}
                    height={500}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={true}
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                )}
              </div>

              {/* NFT Info */}
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-white drop-shadow-sm">{nft.name}</h3>
                  <div className="flex items-center gap-2">
                    <span className={`${getRarityColor(nft.attributes?.rarity)} px-3 py-1 rounded-full text-sm font-bold`}>
                      {nft.attributes?.rarity.charAt(0).toUpperCase() + nft.attributes?.rarity.slice(1)}
                    </span>
                  </div>
                </div>

                <p className="text-white/80 leading-relaxed bg-[rgba(16,38,68,0.6)] p-4 rounded-lg border border-white/10">
                  {nft.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-[rgba(1,148,254,0.15)] to-[rgba(38,221,255,0.05)] rounded-lg p-4 border border-[#0194FE]/20 hover:shadow-[#0194FE]/10 transition-all hover:-translate-y-0.5">
                    <div className="flex items-center space-x-2 text-[#26DDFF] mb-2">
                      <Zap className="h-5 w-5" />
                      <span className="font-semibold text-sm">Lending Power</span>
                    </div>
                    <p className="text-2xl font-bold text-white">
                      {nft.lending_power?.toLocaleString()} <span className="text-[#26DDFF] text-sm">LSHARK</span>
                    </p>
                  </div>

                  <div className="bg-gradient-to-br from-[rgba(38,221,255,0.15)] to-[rgba(1,148,254,0.05)] rounded-lg p-4 border border-[#26DDFF]/20 hover:shadow-[#26DDFF]/10 transition-all hover:-translate-y-0.5">
                    <div className="flex items-center space-x-2 text-[#26DDFF] mb-2">
                      <Target className="h-5 w-5" />
                      <span className="font-semibold text-sm">Strength</span>
                    </div>
                    <p className="text-2xl font-bold text-white">
                      {nft.strength?.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6 relative z-10">
              {/* Blockchain Details */}
              <div className="bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] rounded-xl p-6 border border-[#0194FE]/20 backdrop-blur-sm shadow-lg shadow-black/10 hover:shadow-[#0194FE]/20 transition-all">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
                  <Shield className="h-5 w-5 text-[#26DDFF]" />
                  <span>Blockchain Details</span>
                </h4>
                <div className="space-y-3">
                  <div className="group flex items-center justify-between hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                    <div className="flex items-center space-x-2 text-[#26DDFF]">
                      <Shield className="h-4 w-4" />
                      <span className="text-sm">Contract</span>
                    </div>
                    <div className="flex items-center">
                      <span 
                        className="text-white font-mono text-sm cursor-help mr-2"
                        title={nft.contract_address}
                      >
                        {truncateHash(nft.contract_address)}
                      </span>
                      <button 
                        onClick={() => copyToClipboard(nft.contract_address)}
                        className="text-[#26DDFF] hover:text-[#26DDFF]/80 p-1 rounded-md bg-[#26DDFF]/10 hover:bg-[#26DDFF]/20 transition-colors"
                        title="Copy to clipboard"
                      >
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <div className="group flex items-center justify-between hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                    <div className="flex items-center space-x-2 text-[#26DDFF]">
                      <Target className="h-4 w-4" />
                      <span className="text-sm">Owner</span>
                    </div>
                    <span className="text-white font-mono text-sm">
                      {truncateHash(nft.owner_wallet_address)}
                    </span>
                  </div>

                  <div className="group flex items-center justify-between hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                    <div className="flex items-center space-x-2 text-[#26DDFF]">
                      <Tag className="h-4 w-4" />
                      <span className="text-sm">Value</span>
                    </div>
                    <span className="text-white font-semibold text-sm">
                      {nft.value_in_lshark?.toLocaleString()} <span className="text-[#26DDFF] text-xs">LSHARK</span>
                    </span>
                  </div>

                  <div className="group flex items-center justify-between hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                    <div className="flex items-center space-x-2 text-[#26DDFF]">
                      <Gem className="h-4 w-4" />
                      <span className="text-sm">Rarity Score</span>
                    </div>
                    <span className="text-white font-semibold text-sm">
                      {nft.rarity_score?.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Attributes */}
              <div className="bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] rounded-xl p-6 border border-[#26DDFF]/10 backdrop-blur-sm shadow-lg shadow-black/10 hover:shadow-[#26DDFF]/10 transition-all">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
                  <Gem className="h-5 w-5 text-[#26DDFF]" />
                  <span>Attributes</span>
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {nft.attributes && Object.entries(nft.attributes).map(([key, value]) => (
                    <div
                      key={key}
                      className="bg-white/5 rounded-lg p-3 border border-white/10 hover:bg-white/10 transition-all group hover:shadow-md hover:shadow-[#26DDFF]/10"
                    >
                      <span className="text-[#26DDFF]/80 text-xs font-medium uppercase tracking-wider">
                        {key.replace(/_/g, ' ')}
                      </span>
                      <p 
                        className="text-white font-semibold mt-1.5 text-sm truncate cursor-help"
                        title={typeof value === 'string' ? value : String(value)}
                      >
                        {typeof value === 'string' ? value : String(value)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              <div className="bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] rounded-xl p-6 border border-[#0194FE]/10 backdrop-blur-sm shadow-lg shadow-black/10 hover:shadow-[#0194FE]/10 transition-all">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
                  <Calendar className="h-5 w-5 text-[#26DDFF]" />
                  <span>Timeline</span>
                </h4>
                <div className="space-y-3">
                  {/* Minted Date */}
                  <div className="group hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div className="flex items-center space-x-2 text-[#26DDFF]">
                        <Calendar className="h-4 w-4" />
                        <span className="text-sm">Minted</span>
                      </div>
                      <span className="text-white text-sm font-medium pl-6 sm:pl-0">
                        {formatDate(nft.mint_date)}
                      </span>
                    </div>
                  </div>

                  {/* Last Transfer Date */}
                  {nft.last_transfer_date && (
                    <div className="group hover:bg-white/5 p-3 rounded-lg transition-all border border-transparent hover:border-white/10">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                        <div className="flex items-center space-x-2 text-[#26DDFF]">
                          <ExternalLink className="h-4 w-4" />
                          <span className="text-sm">Last Transfer</span>
                        </div>
                        <span className="text-white text-sm font-medium pl-6 sm:pl-0">
                          {formatDate(nft.last_transfer_date)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Status Flags */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] rounded-xl p-4 border border-white/10 flex items-center justify-between hover:bg-white/5 transition-all hover:shadow-md hover:shadow-[#26DDFF]/10">
                  <span className="text-[#26DDFF] font-medium">Transferable</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      nft.is_transferable
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {nft.is_transferable ? "Yes" : "No"}
                  </span>
                </div>

                <div className="bg-gradient-to-br from-[rgba(40,100,151,0.3)] to-[rgba(16,38,68,0.4)] rounded-xl p-4 border border-white/10 flex items-center justify-between hover:bg-white/5 transition-all hover:shadow-md hover:shadow-[#26DDFF]/10">
                  <span className="text-[#26DDFF] font-medium">Burnable</span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      nft.is_burnable
                        ? "bg-green-500/20 text-green-400 border border-green-500/30"
                        : "bg-red-500/20 text-red-400 border border-red-500/30"
                    }`}
                  >
                    {nft.is_burnable ? "Yes" : "No"}
                  </span>
                </div>
              </div>

              {/* GameFi Integration */}
              <div className="bg-gradient-to-br from-[rgba(0,77,244,0.15)] to-[rgba(16,38,68,0.4)] rounded-xl p-6 border border-[#26DDFF]/20 backdrop-blur-sm shadow-lg hover:shadow-[#26DDFF]/20 transition-all">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 border-b border-white/10 pb-2">
                  <Clock className="h-5 w-5 text-[#26DDFF]" />
                  <span>GameFi Utility</span>
                </h4>
                
                <p className="text-white/80 mb-4">
                  This NFT provides special advantages in the LoanShark GameFi ecosystem:
                </p>
                
                <div className="space-y-3">
                  <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center">
                        <Zap className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <span className="text-white font-medium">Daily Loan Boost</span>
                        <p className="text-white/70 text-xs mt-1">
                          Increases your daily loan limit by {nft.lending_power / 5000}%
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <a 
                    href="https://lshark.net" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block text-center py-3 rounded-xl bg-gradient-to-r from-[#00C3FD] to-[#0194FE] text-white font-bold hover:shadow-lg hover:shadow-[#0194FE]/30 transition-all"
                  >
                    Play on LShark.net →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Style for custom scrollbar */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );

  // Use createPortal to render the modal at the document body level
  return createPortal(modalContent, document.body);
};

export default NFTModal;