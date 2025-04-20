"use client";

import { useState, useEffect } from "react";
import CTAButton from "./CTAButton";

export default function Roadmap() {
  const [animatedItems, setAnimatedItems] = useState<string[]>([]);

  const roadmapItems = [
    {
      quarter: "2024 Q2",
      title: "Project Inception",
      items: [
        "Team formation",
        "Initial concept development",
        "Market research and analysis",
        "Whitepaper draft",
      ],
      completed: true,
    },
    {
      quarter: "2024 Q3",
      title: "Foundation Building",
      items: [
        "Tokenomics finalization",
        "Smart contract development",
        "Security audit preparation",
        "Community building initiation",
      ],
      completed: true,
    },
    {
      quarter: "2025 Q1",
      title: "Pre-Launch Phase",
      items: [
        "Website launch",
        "Whitepaper publication",
        "Community expansion",
        "Strategic partnerships",
      ],
      completed: true,
    },
    {
      quarter: "2025 Q2",
      title: "Token Presale",
      items: [
        "Presale launch",
        "Marketing campaign",
        "Exchange listing preparations",
        "Development of core platform features",
      ],
      completed: false,
      active: true,
    },
    {
      quarter: "2025 Q3",
      title: "Platform Launch",
      items: [
        "Token generation event",
        "DEX listing",
        "Platform beta release",
        "Staking program launch",
      ],
      completed: false,
    },
    {
      quarter: "2026 Q1",
      title: "Ecosystem Expansion",
      items: [
        "Mobile app release",
        "Major CEX listings",
        "Cross-chain integration",
        "Governance system implementation",
      ],
      completed: false,
    },
    {
      quarter: "2026 Q2",
      title: "Global Expansion",
      items: [
        "International marketing campaigns",
        "Additional language support",
        "Enterprise partnerships",
        "Advanced DeFi products",
      ],
      completed: false,
    },
  ];

  // Intersection observer to animate items as they come into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setAnimatedItems((prev) => [...prev, entry.target.id]);
          }
        });
      },
      { threshold: 0.2 }
    );

    const elements = document.querySelectorAll(".roadmap-item");
    elements.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="roadmap" className="relative w-full py-20 overflow-hidden">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-block mb-3">
            {/* <div className="bg-gradient-to-r from-[#004DF4]/20 to-[#26DDFF]/20 rounded-full px-6 py-2">
              <p className="text-[#26DDFF] font-semibold tracking-wider text-sm">PROJECT TIMELINE</p>
            </div> */}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
            Our Strategic <span className="text-[#26DDFF]">Roadmap</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Our comprehensive development plan designed to deliver maximum value
            and innovation to early investors and community members.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline central line */}
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#004DF4] via-[#26DDFF] to-[#004DF4]/30 transform md:-translate-x-1/2">
            <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 w-6 h-6 rounded-full bg-[#26DDFF]/30 animate-pulse"></div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-3 h-3 rounded-full bg-[#26DDFF]"></div>
          </div>

          {/* Timeline items */}
          <div className="relative">
            {roadmapItems.map((item, index) => (
              <div
                key={index}
                id={`roadmap-${item.quarter}`}
                className={`roadmap-item relative mb-16 md:mb-24 transition-all duration-700 ease-out
        ${
          animatedItems.includes(`roadmap-${item.quarter}`)
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
              >
                {/* Timeline node */}
                <div
                  className={`absolute z-20 left-[15px] md:left-1/2 transform md:-translate-x-1/2
          w-[30px] h-[30px] rounded-full border-4 timeline-node
          ${
            item.completed
              ? "bg-[#26DDFF] border-[#26DDFF]/30"
              : item.active
              ? "bg-[#004DF4] border-[#26DDFF]"
              : "bg-[#102644] border-[#26DDFF]/20"
          }`}
                >
                  {item.completed && (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                      viewBox="0 0 20 20"
                      fill="#000"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                  {item.active && (
                    <div className="absolute -inset-2 rounded-full animate-ping bg-[#26DDFF]/30"></div>
                  )}
                </div>

                {/* Content */}
                <div
                  className={`ml-[50px] md:ml-0 md:w-[calc(50%-40px)] 
          ${index % 2 === 0 ? "md:mr-auto" : "md:ml-auto"}`}
                >
                  {/* Quarter label - visible on top or conditionally */}
                  <div
                    className={`font-bold text-lg mb-3 flex items-center
            ${
              item.completed
                ? "text-[#26DDFF]"
                : item.active
                ? "text-[#00C3FD]"
                : "text-white"
            }
            ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}
                  >
                    <div className="md:hidden inline-block mr-2 w-[20px] h-[20px] rounded-full bg-gradient-to-r from-[#004DF4] to-[#26DDFF] opacity-70"></div>
                    <span>{item.quarter}</span>
                  </div>

                  {/* Content card */}
                  <div
                    className={`relative rounded-2xl backdrop-blur-xl border p-6 transition-all duration-300
            ${
              item.active
                ? "bg-[rgba(0,77,244,0.15)] border-[#26DDFF]/40 shadow-[0_0_20px_rgba(38,221,255,0.15)]"
                : item.completed
                ? "bg-[rgba(38,221,255,0.07)] border-[#26DDFF]/30"
                : "bg-[rgba(16,38,68,0.6)] border-white/10"
            }`}
                  >
                    {/* Title */}
                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center justify-between">
                      {item.title}
                      <span
                        className={`text-xs font-normal px-3 py-1 rounded-full
                ${
                  item.completed
                    ? "bg-[#26DDFF]/20 text-[#26DDFF]"
                    : item.active
                    ? "bg-[#004DF4]/30 text-[#00C3FD] animate-pulse"
                    : "bg-white/10 text-white/60"
                }`}
                      >
                        {item.completed
                          ? "Completed"
                          : item.active
                          ? "In Progress"
                          : "Upcoming"}
                      </span>
                    </h3>

                    {/* Milestone list */}
                    <div className="space-y-3">
                      {item.items.map((milestone, idx) => (
                        <div key={idx} className="flex items-start group">
                          <div
                            className={`mt-1 mr-3 w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0
                    ${
                      item.completed
                        ? "bg-[#26DDFF]/20 text-[#26DDFF]"
                        : item.active
                        ? "bg-[#004DF4]/20 text-[#00C3FD]"
                        : "bg-white/10 text-white/60"
                    }`}
                          >
                            {item.completed ? (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-3 w-3"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={3}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            ) : (
                              <span className="text-xs">{idx + 1}</span>
                            )}
                          </div>
                          <p
                            className={`text-lg transition-colors duration-300
                    ${
                      item.completed
                        ? "text-white"
                        : item.active
                        ? "text-white"
                        : "text-white/70 group-hover:text-white"
                    }`}
                          >
                            {milestone}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Progress bar for active quarter */}
                    {item.active && (
                      <div className="mt-8">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-white/70">Progress</span>
                          <span className="text-[#26DDFF]">50%</span>
                        </div>
                        <div className="h-2 w-full bg-[#102644]/80 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-[#004DF4] to-[#26DDFF]"
                            style={{ width: "50%" }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision Section */}
        <div className="mt-32 relative">
          <div className="border border-[#26DDFF]/20 rounded-3xl backdrop-blur-lg bg-gradient-to-br from-[#102644]/80 to-[#0C1C33]/80 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#26DDFF]/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#004DF4]/5 rounded-full blur-3xl"></div>

            <div className="relative z-10 p-10 md:p-16">
              <div className="text-center mb-12">
                <div className="inline-block mb-3">
                  <div className="bg-[#26DDFF]/10 rounded-full px-5 py-1.5">
                    <p className="text-[#26DDFF] font-medium tracking-wider text-sm">
                      LOOKING AHEAD
                    </p>
                  </div>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white">
                  Our <span className="text-[#26DDFF]">Vision</span> for the
                  Future
                </h3>
                <p className="text-white/70 max-w-2xl mx-auto mt-4">
                  Beyond our planned roadmap, we&lsquo;re building towards
                  becoming the premier DeFi gaming platform on Solana, with
                  millions of users and a thriving ecosystem.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Vision Card 1 */}
                <div className="rounded-2xl bg-gradient-to-br from-[#102644]/90 to-[#0C1C33]/70 border border-white/10 group hover:border-[#26DDFF]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(38,221,255,0.15)] p-6">
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-[#004DF4]/20 to-[#26DDFF]/20 flex items-center justify-center text-[#26DDFF] group-hover:from-[#004DF4]/30 group-hover:to-[#26DDFF]/30 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                      />
                    </svg>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    Industry Leadership
                  </h4>
                  <p className="text-white/70 group-hover:text-white/90 transition-all duration-300">
                    Becoming the #1 DeFi gaming platform on Solana with
                    innovative products and services that set industry
                    standards.
                  </p>
                </div>

                {/* Vision Card 2 */}
                <div className="rounded-2xl bg-gradient-to-br from-[#102644]/90 to-[#0C1C33]/70 border border-white/10 group hover:border-[#26DDFF]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(38,221,255,0.15)] p-6">
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-[#004DF4]/20 to-[#26DDFF]/20 flex items-center justify-center text-[#26DDFF] group-hover:from-[#004DF4]/30 group-hover:to-[#26DDFF]/30 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                      />
                    </svg>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    Global Adoption
                  </h4>
                  <p className="text-white/70 group-hover:text-white/90 transition-all duration-300">
                    Expanding our platform to millions of active users worldwide
                    through localized experiences and robust infrastructure.
                  </p>
                </div>

                {/* Vision Card 3 */}
                <div className="rounded-2xl bg-gradient-to-br from-[#102644]/90 to-[#0C1C33]/70 border border-white/10 group hover:border-[#26DDFF]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(38,221,255,0.15)] p-6">
                  <div className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-[#004DF4]/20 to-[#26DDFF]/20 flex items-center justify-center text-[#26DDFF] group-hover:from-[#004DF4]/30 group-hover:to-[#26DDFF]/30 transition-all duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                      />
                    </svg>
                  </div>

                  <h4 className="text-xl font-bold text-white mb-3">
                    Ecosystem Growth
                  </h4>
                  <p className="text-white/70 group-hover:text-white/90 transition-all duration-300">
                    Building a comprehensive ecosystem of games, tools, and
                    services powered by our platform and token economy.
                  </p>
                </div>
              </div>

              <div className="mt-12 flex justify-center">
                <a
                  href="https://presale.lshark.net/whitepaper"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <button className="w-48 h-12 flex items-center justify-center rounded-[23.5px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-base md:text-lg font-bold font-poppins cursor-pointer">
                    Read Whitepaper
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
