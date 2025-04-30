"use client";

import { useState, useEffect } from "react";
import CTAButton from "./CTAButton";
import BorderedRectangleSVG from "./BorderedRectangleSVG";
import DecorativeCircleSVG from "./DecorativeCircleSVG";
import Image from "next/image";
import NFTModal, { NFTData } from "./nft-modal";

export default function Showcase() {
  // Sample data for the Loan Sharks
  const sharks = [
    {
      id: 1,
      name: "Johnny Shark",
      rarity: "Common",
      description: "The deeper the deal, the deadlier his bite.",
      image:
        "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/johnny.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9qb2hubnkucG5nIiwiaWF0IjoxNzQ0Mjk1MjMxLCJleHAiOjMxNzA3Mjc1OTIzMX0.FDsuw4RaTFr2JFAgOGpIiXMV-9g4m8vinpx-y1zcyIE",
      purchaseAmount: "$250 - $499",
      unlocked: true,
      nftData: {
        token_id: "limited-1712886610000-8F8F2wZz",
        name: "Johnny Shark",
        description: "The deeper the deal, the deadlier his bite.",
        image_url:
          "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/johnny.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9qb2hubnkucG5nIiwiaWF0IjoxNzQ0Mjk1MjMxLCJleHAiOjMxNzA3Mjc1OTIzMX0.FDsuw4RaTFr2JFAgOGpIiXMV-9g4m8vinpx-y1zcyIE",
        animation_url: "https://example.com/animation.mp4",
        metadata_url: "https://example.com/metadata.json",
        level: 1,
        value: 1000,
        lending_power: 50000,
        value_in_lshark: 50000,
        owner_wallet_address: "8F8F2wZzZ34GngmHWkYW84uY95ZeNF2osg3W7MGBLN9g",
        owner_id: "user123",
        collection_id: null,
        is_transferable: true,
        is_burnable: false,
        supply: 900000000,
        attributes: { type: "limited", rarity: "common" },
        properties: { artist: "LoanShark PreSale" },
        rarity_score: 10.0,
        mint_date: new Date().toISOString(),
        status: "owned",
        contract_address: "CdDja6CaGv6UbHQcV5xbNx6iRHW1dQ6YLKSbR7vCaKz3",
        strength: 1000,
      },
    },
    {
      id: 2,
      name: "El Tiburón Azul",
      rarity: "Uncommon",
      description: "Born to score, built to conquer the ocean pitch.",
      image:
        "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/el-tiburon-azul.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9lbC10aWJ1cm9uLWF6dWwucG5nIiwiaWF0IjoxNzQ0Mjk1MzIzLCJleHAiOjMxNzA3Mjc1OTMyM30.r1_sotL3ROnljYoHxf5Al2r-bp2SD81qv2fDvcJ1GCM",
      purchaseAmount: "$500 - $999",
      unlocked: true,
      nftData: {
        token_id: "limited-1712886615000-8F8F2wZz",
        name: "El Tiburón Azul",
        description: "Born to score, built to conquer the ocean pitch.",
        image_url:
          "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/el-tiburon-azul.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9lbC10aWJ1cm9uLWF6dWwucG5nIiwiaWF0IjoxNzQ0Mjk1MzIzLCJleHAiOjMxNzA3Mjc1OTMyM30.r1_sotL3ROnljYoHxf5Al2r-bp2SD81qv2fDvcJ1GCM",
        animation_url: "https://example.com/animation.mp4",
        metadata_url: "https://example.com/metadata.json",
        level: 2,
        value: 1000,
        lending_power: 100000,
        value_in_lshark: 100000,
        owner_wallet_address: "8F8F2wZzZ34GngmHWkYW84uY95ZeNF2osg3W7MGBLN9g",
        owner_id: "user123",
        collection_id: null,
        is_transferable: true,
        is_burnable: false,
        supply: 900000000,
        attributes: { type: "limited", rarity: "uncommon" },
        properties: { artist: "LoanShark PreSale" },
        rarity_score: 25.0,
        mint_date: new Date().toISOString(),
        status: "owned",
        contract_address: "CdDja6CaGv6UbHQcV5xbNx6iRHW1dQ6YLKSbR7vCaKz3",
        strength: 5000,
      },
    },
    {
      id: 3,
      name: "Don Finucch",
      rarity: "Rare",
      description:
        "Respect earned. Loyalty demanded. Bites are non-negotiable.",
      image:
        "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/don.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9kb24ucG5nIiwiaWF0IjoxNzQ0Mjk1Mzc0LCJleHAiOjMxNzA3Mjc1OTM3NH0.KA6A5h9nGWlXuu9aRzxlRRT5ViMfTeQhJTbRaxg6ebs",
      purchaseAmount: "$1,000 - $4,999",
      unlocked: true,
      nftData: {
        token_id: "limited-1712886620000-8F8F2wZz",
        name: "Don Finucch",
        description:
          "Respect earned. Loyalty demanded. Bites are non-negotiable.",
        image_url:
          "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/don.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9kb24ucG5nIiwiaWF0IjoxNzQ0Mjk1Mzc0LCJleHAiOjMxNzA3Mjc1OTM3NH0.KA6A5h9nGWlXuu9aRzxlRRT5ViMfTeQhJTbRaxg6ebs",
        animation_url: "https://example.com/animation.mp4",
        metadata_url: "https://example.com/metadata.json",
        level: 3,
        value: 1000,
        lending_power: 150000,
        value_in_lshark: 150000,
        owner_wallet_address: "8F8F2wZzZ34GngmHWkYW84uY95ZeNF2osg3W7MGBLN9g",
        owner_id: "user123",
        collection_id: null,
        is_transferable: true,
        is_burnable: false,
        supply: 900000000,
        attributes: { type: "limited", rarity: "rare" },
        properties: { artist: "LoanShark PreSale" },
        rarity_score: 25.0,
        mint_date: new Date().toISOString(),
        status: "owned",
        contract_address: "CdDja6CaGv6UbHQcV5xbNx6iRHW1dQ6YLKSbR7vCaKz3",
        strength: 5000,
      },
    },
    {
      id: 4,
      name: "Leonardo DiShark",
      rarity: "Epic",
      description: "Classy, cunning, and always ready for a killer toast.",
      image:
        "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/leonardo.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9sZW9uYXJkby5wbmciLCJpYXQiOjE3NDQyOTU0MDgsImV4cCI6MzE3MDcyNzU5NDA4fQ.ud9zClmdfIWP9N2TKqIdWrDT3pIrZKyHXrtU6I7A8UM",
      purchaseAmount: "$5,000 - $9,999",
      unlocked: true,
      nftData: {
        token_id: "limited-1712886625000-8F8F2wZz",
        name: "Leonardo DiShark",
        description: "Classy, cunning, and always ready for a killer toast.",
        image_url:
          "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/leonardo.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9sZW9uYXJkby5wbmciLCJpYXQiOjE3NDQyOTU0MDgsImV4cCI6MzE3MDcyNzU5NDA4fQ.ud9zClmdfIWP9N2TKqIdWrDT3pIrZKyHXrtU6I7A8UM",
        animation_url: "https://example.com/animation.mp4",
        metadata_url: "https://example.com/metadata.json",
        level: 4,
        value: 1000,
        lending_power: 200000,
        value_in_lshark: 200000,
        owner_wallet_address: "8F8F2wZzZ34GngmHWkYW84uY95ZeNF2osg3W7MGBLN9g",
        owner_id: "user123",
        collection_id: null,
        is_transferable: true,
        is_burnable: false,
        supply: 900000000,
        attributes: { type: "limited", rarity: "epic" },
        properties: { artist: "LoanShark PreSale" },
        rarity_score: 35.0,
        mint_date: new Date().toISOString(),
        status: "owned",
        contract_address: "CdDja6CaGv6UbHQcV5xbNx6iRHW1dQ6YLKSbR7vCaKz3",
        strength: 10000,
      },
    },
    {
      id: 5,
      name: "Shark Fresh",
      rarity: "Legendary",
      description: "Cool under pressure, sharp in every bite.",
      image:
        "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/fresh.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9mcmVzaC5wbmciLCJpYXQiOjE3NDQyOTU0NDMsImV4cCI6MzE3MDcyNzU5NDQzfQ.31y0_9E1LnLk3mA4GYuFOWjVtdXRjXGjiBLZ4H0Psn4",
      purchaseAmount: "$10,000+",
      unlocked: true,
      nftData: {
        token_id: "limited-1712886630000-8F8F2wZz",
        name: "Shark Fresh",
        description: "Cool under pressure, sharp in every bite.",
        image_url:
          "https://khrmfzezrwjplqgzjsej.supabase.co/storage/v1/object/sign/NFTs/system/fresh.png?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1cmwiOiJORlRzL3N5c3RlbS9mcmVzaC5wbmciLCJpYXQiOjE3NDQyOTU0NDMsImV4cCI6MzE3MDcyNzU5NDQzfQ.31y0_9E1LnLk3mA4GYuFOWjVtdXRjXGjiBLZ4H0Psn4",
        animation_url: "https://example.com/animation.mp4",
        metadata_url: "https://example.com/metadata.json",
        level: 5,
        value: 1000,
        lending_power: 500000,
        value_in_lshark: 500000,
        owner_wallet_address: "8F8F2wZzZ34GngmHWkYW84uY95ZeNF2osg3W7MGBLN9g",
        owner_id: "user123",
        collection_id: null,
        is_transferable: true,
        is_burnable: false,
        supply: 900000000,
        attributes: { type: "limited", rarity: "legendary" },
        properties: { artist: "LoanShark PreSale" },
        rarity_score: 90.0,
        mint_date: new Date().toISOString(),
        status: "owned",
        contract_address: "CdDja6CaGv6UbHQcV5xbNx6iRHW1dQ6YLKSbR7vCaKz3",
        strength: 15000,
      },
    },
  ];

  // Hover state for cards
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // State for modal
  const [selectedNFT, setSelectedNFT] = useState<NFTData | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // State to track if component is mounted
  const [mounted, setMounted] = useState(false);

  // Set mounted to true after component mounts
  useEffect(() => {
    setMounted(true);
  }, []);

  // Function to open the modal with the selected NFT
  const openNFTModal = (nft: NFTData) => {
    setSelectedNFT(nft);
    setIsModalOpen(true);
  };

  return (
    <section className="relative w-full py-10 md:py-20 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Title and subtitle */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 uppercase">
            $SHARK <span className="text-[#26DDFF]">GameFi</span> NFTs
          </h2>
          <p className="text-white/70 max-w-3xl mx-auto text-sm md:text-base">
            Secure your $SHARK NFTs today and gain powerful advantages in the
            LoanShark GameFi ecosystem. These NFTs provide special abilities and
            bonuses that enhance your gameplay and earning potential.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-8 mb-8 md:mb-12">
          {/* Left side - Smart contract info with Shark SVG Circle */}
          <div className="lg:col-span-4 mb-8 lg:mb-0">
            <div className="relative box-border w-full h-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8">
              <BorderedRectangleSVG
                className="absolute top-0 left-0 w-full h-full"
                padding={5}
                radius={25}
                strokeWidth={3}
                startColor="#004DF4"
                endColor="#26DDFF"
              />

              <div className="relative z-10 flex flex-col items-center h-full">
                <h3 className="text-xl md:text-2xl font-bold text-center text-white mb-1">
                  LOANSHARK GAMEFI
                </h3>
                <p className="text-center text-xs md:text-sm text-[#26DDFF] mb-4 md:mb-8">
                  Powered by Solana Network
                </p>

                {/* Circle with shark SVG in the middle */}
                <div className="relative my-4 md:my-8">
                  <DecorativeCircleSVG
                    circleSize={140}
                    svgScale={1.5}
                    topPosition="43%"
                    leftPosition="38%"
                    primaryStartColor="#004DF4"
                    primaryEndColor="#26DDFF"
                    secondaryStartColor="#26BAD8"
                    secondaryEndColor="#1C3D71"
                    circleStartColor="#11639D"
                    circleEndColor="rgba(255, 255, 255, 0)"
                  />

                  {/* Shark SVG in the middle */}
                  {mounted && (
                    <div
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20"
                      style={{
                        filter:
                          "drop-shadow(0px 0px 15px rgba(38, 221, 255, 0.5))",
                      }}
                    >
                      <Image
                        src="/img/logo2.png"
                        alt="Shark Logo"
                        width={80}
                        height={80}
                        className="w-full h-full"
                        priority
                      />
                    </div>
                  )}
                </div>

                <p className="text-white/80 text-center mb-6 md:mb-12 text-xs md:text-sm flex-grow">
                  Join the most innovative DeFi gaming ecosystem on Solana. Use
                  your NFTs to gain powerful advantages, boost your earnings,
                  and dominate the financial ocean.
                </p>

                <a
                  href="https://lshark.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block w-full"
                >
                  <CTAButton
                    text="PLAY NOW"
                    className="mx-auto mt-auto w-full"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Right side - NFT grid */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sharks.map((shark, index) => (
                <div
                  key={shark.id}
                  className="relative"
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 overflow-hidden transition-all duration-300">
                    {/* Image with overlay */}
                    <div className="relative aspect-square overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(0,13,28,0.5)] to-[rgba(0,13,28,0.9)] z-10"></div>
                      <div className="w-full h-full">
                        <Image
                          src={shark.image}
                          alt={shark.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          width={400}
                          height={400}
                        />
                      </div>

                      {/* Purchase Amount Badge */}
                      <div className="absolute top-2 md:top-3 left-2 md:left-3 z-20">
                        <span className="px-2 md:px-3 py-0.5 md:py-1 rounded-full text-2xs md:text-xs font-medium bg-[rgba(0,0,0,0.5)] backdrop-blur-sm text-white border border-white/20">
                          {shark.purchaseAmount}
                        </span>
                      </div>

                      {/* Rarity Badge */}
                      <div className="absolute top-2 md:top-3 right-2 md:right-3 z-20">
                        <span
                          className={`px-2 md:px-3 py-0.5 md:py-1 rounded-full text-2xs md:text-xs font-medium ${
                            shark.rarity === "Legendary"
                              ? "bg-[rgba(255,0,0,0.2)] text-red-400 border border-red-500/30"
                              : shark.rarity === "Epic"
                              ? "bg-[rgba(255,215,0,0.2)] text-yellow-400 border border-yellow-500/30"
                              : shark.rarity === "Rare"
                              ? "bg-[rgba(147,112,219,0.2)] text-purple-400 border border-purple-500/30"
                              : shark.rarity === "Uncommon"
                              ? "bg-[rgba(0,128,255,0.2)] text-blue-400 border border-blue-500/30"
                              : "bg-[rgba(0,255,128,0.2)] text-green-400 border border-green-500/30"
                          }`}
                        >
                          {shark.rarity}
                        </span>
                      </div>

                      {/* Shark Name */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 z-20">
                        <h3 className="text-base md:text-xl font-bold text-white mb-1">
                          {shark.name}
                        </h3>
                        <p className="text-xs text-white/80 line-clamp-2">
                          {shark.description}
                        </p>
                      </div>
                    </div>

                    {/* View Details Button */}
                    <div className="p-3 md:p-4 border-t border-white/10 bg-[rgba(0,13,28,0.3)]">
                      <button
                        onClick={() => openNFTModal(shark.nftData)}
                        className="w-full py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium flex items-center justify-center transition-all duration-300 text-white bg-gradient-to-r from-[#00C3FD] to-[#0194FE] hover:shadow-[0_0_15px_rgba(38,221,255,0.3)]"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-3 w-3 md:h-4 md:w-4 mr-1 md:mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                          />
                        </svg>
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* GameFi Features section */}
        <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-sm rounded-2xl md:rounded-[30px] border border-white/10 p-4 md:p-8 mb-8 md:mb-12">
          <div className="relative z-10">
            <h4 className="text-lg md:text-2xl font-bold mb-4 md:mb-8 text-center text-white">
              POWER UP YOUR{" "}
              <span className="text-[#26DDFF]">GAMEFI EXPERIENCE</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Enhanced Lending Power
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  $SHARK NFTs increase your lending capacity in the LoanShark
                  GameFi platform, allowing you to make bigger moves in the
                  market.
                </p>
              </div>
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Exclusive Game Access
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  Gain early access to new game features, special lending pools,
                  and limited-time events with boosted rewards.
                </p>
              </div>
              <div className="bg-[rgba(0,77,244,0.15)] backdrop-blur-sm rounded-xl md:rounded-[20px] border border-white/10 p-3 md:p-5">
                <h5 className="font-medium text-[#26DDFF] text-sm md:text-base mb-1 md:mb-2">
                  Fee Reduction
                </h5>
                <p className="text-xs md:text-sm text-white/80">
                  Holding $SHARK NFTs reduces transaction fees in the game by up
                  to 50%, maximizing your profits on every deal.
                </p>
              </div>
            </div>

            <div className="flex justify-center pt-4 md:pt-8">
              <a
                href="https://lshark.net"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <button
       className="w-40 h-12 flex items-center justify-center rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold font-poppins cursor-pointer">
        Play on Lshark
      </button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* NFT Modal */}
      <NFTModal
        nft={selectedNFT}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Decorative blur glow at bottom */}
      <div className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1] opacity-70 w-[600px] h-[100px] bg-bottom-glow rounded-full"></div>

      <style jsx>{`
        /* Bottom glow effect */
        .bg-bottom-glow {
          background: radial-gradient(
            ellipse at center,
            rgba(0, 148, 254, 0.15) 0%,
            rgba(16, 38, 68, 0) 70%
          );
          filter: blur(30px);
        }

        /* Custom text size for extra small text */
        .text-2xs {
          font-size: 0.7rem;
          line-height: 1rem;
        }

        /* Responsive adjustments for small screens */
        @media (max-width: 640px) {
          .bg-bottom-glow {
            width: 300px;
            height: 80px;
          }
        }
      `}</style>
    </section>
  );
}
