"use client"

import { useState, useEffect } from "react";

export default function FAQ() {
  const [searchQuery, setSearchQuery] = useState("");
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [animatedItems, setAnimatedItems] = useState<string[]>([]);

  // FAQ data
  const faqs = [
    {
      question: "What is LoanShark?",
      answer:
        "LoanShark is a revolutionary DeFi gaming ecosystem that combines decentralized finance with gaming mechanics. The $SHARK token is the native utility token that powers the entire ecosystem, providing governance rights, staking rewards, and in-game benefits.",
    },
    {
      question: "How can I participate in the presale?",
      answer:
        "To participate in the presale, connect your wallet on our website, select the amount of tokens you wish to purchase, and complete the transaction using either SOL or USDC. The minimum purchase amount is 1,000 $SHARK tokens, and you'll receive your tokens according to the vesting schedule after the presale concludes.",
    },
    {
      question: "When will the tokens be distributed?",
      answer:
        "Tokens purchased during the presale will be distributed according to the vesting schedule after the Token Generation Event (TGE). 25% of presale tokens will be unlocked at TGE, with the remaining tokens unlocking linearly over 3 months. You'll be able to claim your tokens directly on our platform.",
    },
    {
      question: "Is there a minimum or maximum purchase amount?",
      answer:
        "The minimum purchase amount is 1,000 $SHARK tokens. The maximum purchase amount per wallet is 1,000,000 $SHARK tokens to ensure fair distribution. However, larger allocations may be available for strategic investors through private sale arrangements.",
    },
    {
      question: "What happens if a presale phase sells out early?",
      answer:
        "If a presale phase sells out before the scheduled end date, the next phase will automatically begin. This ensures that interested participants always have an opportunity to join, albeit at a higher price point. This mechanism helps reward early participants while still allowing new investors to join.",
    },
    {
      question: "How will the funds raised be used?",
      answer:
        "Funds raised during the presale will be allocated according to our transparent budget: 40% for development, 25% for marketing and user acquisition, 20% for liquidity provision, 10% for security audits, and 5% for legal and operational expenses. Regular updates on fund usage will be provided to the community.",
    },
    {
      question: "When will $SHARK be listed on exchanges?",
      answer:
        "We plan to list $SHARK on decentralized exchanges immediately after the presale concludes. Centralized exchange listings will follow according to our roadmap, with the first CEX listings targeted for Q1 2024. We're already in discussions with several major exchanges.",
    },
    {
      question: "Is the smart contract audited?",
      answer:
        "Yes, our smart contracts have been audited by leading security firms in the blockchain space. The audit reports are available on our GitHub repository and website for transparency. We take security very seriously and have implemented all recommended measures to ensure the safety of user funds.",
    },
    {
      question: "What blockchain is LoanShark built on?",
      answer:
        "LoanShark is built on the Solana blockchain, chosen for its high throughput, low transaction costs, and growing ecosystem. This allows us to provide a seamless and cost-effective experience for users, particularly important for gaming applications where frequent transactions are common.",
    },
    {
      question: "What are the benefits of staking $SHARK tokens?",
      answer:
        "Staking $SHARK tokens provides multiple benefits: earning passive income through staking rewards, gaining voting rights in governance decisions, receiving boosted rewards in the gaming ecosystem, and getting priority access to new features and products. The longer you stake, the greater the benefits.",
    },
    {
      question: "Can I participate in the presale from any country?",
      answer:
        "The presale is open globally except for residents of countries where token sales are restricted by law. Please ensure compliance with your local regulations before participating. We cannot provide legal advice, so it's important to consult with a legal professional if you're uncertain.",
    },
    {
      question: "What makes LoanShark different from other DeFi gaming projects?",
      answer:
        "LoanShark differentiates itself through its unique combination of DeFi mechanics and gaming elements, creating a sustainable ecosystem where players can earn while playing. Our focus on security, user experience, and long-term sustainability sets us apart from many projects in the space.",
    },
  ];

  // Filter FAQs based on search query
  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

    const elements = document.querySelectorAll(".faq-item");
    elements.forEach((item) => {
      observer.observe(item);
    });

    return () => observer.disconnect();
  }, []);

  // Toggle FAQ item
  const toggleItem = (index: number) => {
    setOpenItem(openItem === index ? null : index);
  };

  return (
    <section id="faq" className="relative w-full py-20 overflow-hidden">

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">
            Frequently Asked <span className="text-[#26DDFF]">Questions</span>
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto text-lg">
            Find answers to the most common questions about the $SHARK token
            presale and the LoanShark ecosystem.
          </p>
        </div>

        {/* Search Box with Glassmorphism */}
        <div className="relative max-w-3xl mx-auto mb-12">
          <div className="absolute inset-0 bg-[rgba(40,100,151,0.15)] backdrop-blur-[15px] rounded-[20px] -m-2 z-[-1]"></div>
          <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[20px] border border-white/10 p-4 flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-[#26DDFF]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search questions..."
              className="w-full bg-transparent border-none outline-none text-white ml-3 placeholder:text-white/50"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          
          {/* Light glow under search box */}
          <div 
            className="absolute bottom-[-10px] left-1/2 transform -translate-x-1/2 z-[-1]"
            style={{
              width: "80%",
              height: "20px",
              background: "radial-gradient(ellipse at center, rgba(38,221,255,0.2) 0%, rgba(4,34,107,0) 70%)",
              borderRadius: "50%",
              filter: "blur(10px)",
            }}
          />
        </div>

        {/* FAQ Accordion */}
        <div className="relative max-w-4xl mx-auto">
          {filteredFaqs.length > 0 ? (
            <div className="space-y-6">
              {filteredFaqs.map((faq, index) => (
                <div
                  key={index}
                  id={`faq-${index}`}
                  className={`faq-item transition-all duration-700 ease-out
                    ${animatedItems.includes(`faq-${index}`) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                >
                  <div 
                    className={`relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[20px] border overflow-hidden
                      ${openItem === index 
                        ? 'border-[#26DDFF]/30 shadow-[0_0_20px_rgba(38,221,255,0.15)]' 
                        : 'border-white/10 hover:border-white/20'}`}
                  >
                    {/* Question (accordion header) */}
                    <button
                      onClick={() => toggleItem(index)}
                      className="w-full text-left px-6 py-5 flex justify-between items-center"
                    >
                      <h3 className="text-lg md:text-xl font-semibold text-white">{faq.question}</h3>
                      <div 
                        className={`w-8 h-8 rounded-full flex items-center justify-center bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] transition-transform duration-300
                          ${openItem === index ? 'rotate-45' : 'rotate-0'}`}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-5 w-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6v12m6-6H6"
                          />
                        </svg>
                      </div>
                    </button>

                    {/* Answer (accordion content) */}
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out
                        ${openItem === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-6 pb-6 pt-2 text-white/80 border-t border-white/10">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative box-border w-full bg-[rgba(40,100,151,0.27)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-12 text-center">
              <p className="text-white text-lg mb-4">No questions found matching your search.</p>
              <p className="text-white/70">Try using different keywords or browse all our FAQs.</p>
              <button 
                onClick={() => setSearchQuery("")}
                className="mt-6 text-[#26DDFF] underline underline-offset-4"
              >
                Clear search
              </button>
            </div>
          )}
        </div>

        {/* Contact section */}
        <div className="mt-16 text-center">
          <div className="relative box-border w-full max-w-3xl mx-auto bg-[rgba(0,77,244,0.15)] backdrop-blur-[25px] rounded-[30px] border border-white/10 p-8">
            {/* Background glow inside box */}
            <div className="absolute top-0 left-0 right-0 bottom-0 rounded-[30px] overflow-hidden">
              <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-r from-[rgba(0,195,253,0.1)] to-[rgba(0,77,244,0.05)] blur-3xl opacity-40"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold text-white mb-4">Still have questions?</h3>
              <p className="text-white/70 mb-8 max-w-xl mx-auto">
                Join our community to get real-time answers from our team and connect with other $SHARK token holders.
              </p>

              <div className="flex flex-wrap justify-center gap-6">
                <a href="https://discord.gg/lshark" className="group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mx-auto mb-2 transition-transform transform group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.54 0c1.356 0 2.46 1.104 2.46 2.472v21.528l-2.58-2.28-1.452-1.344-1.536-1.428.636 2.22h-13.608c-1.356 0-2.46-1.104-2.46-2.472v-16.224c0-1.368 1.104-2.472 2.46-2.472h16.08zm-4.632 15.672c2.652-.084 3.672-1.824 3.672-1.824 0-3.864-1.728-6.996-1.728-6.996-1.728-1.296-3.372-1.26-3.372-1.26l-.168.192c2.04.624 2.988 1.524 2.988 1.524-1.248-.684-2.472-1.02-3.612-1.152-.864-.096-1.692-.072-2.424.024l-.204.024c-.42.036-1.44.192-2.724.756-.444.204-.708.348-.708.348s.996-.948 3.156-1.572l-.12-.144s-1.644-.036-3.372 1.26c0 0-1.728 3.132-1.728 6.996 0 0 1.008 1.74 3.66 1.824 0 0 .444-.54.804-.996-1.524-.456-2.1-1.416-2.1-1.416l.336.204.048.036.047.027.014.006.047.027c.3.168.6.3.876.408.492.192 1.08.384 1.764.516.9.168 1.956.228 3.108.012.564-.096 1.14-.264 1.74-.516.42-.156.888-.384 1.38-.708 0 0-.6.984-2.172 1.428.36.456.792.972.792.972zm-5.58-5.604c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332.012-.732-.54-1.332-1.224-1.332zm4.38 0c-.684 0-1.224.6-1.224 1.332 0 .732.552 1.332 1.224 1.332.684 0 1.224-.6 1.224-1.332 0-.732-.54-1.332-1.224-1.332z" />
                    </svg>
                  </div>
                  <span className="text-white/80 group-hover:text-white">Discord</span>
                </a>

                <a href="https://x.com/loansharksol" className="group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mx-auto mb-2 transition-transform transform group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                    </svg>
                  </div>
                  <span className="text-white/80 group-hover:text-white">Twitter</span>
                </a>

                <a href="https://t.me/loansharksol" className="group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mx-auto mb-2 transition-transform transform group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm4.614 7.287l-1.838 8.67c-.128.604-.47.755-.99.47l-2.802-2.064-1.35 1.297c-.15.144-.277.263-.566.263l.198-2.848 5.15-4.65c.225-.203-.05-.316-.347-.112L7.5 12.656l-2.37-.963c-.513-.208-.525-.524.11-.77l9.24-3.56c.428-.16.802.104.734.924z" />
                    </svg>
                  </div>
                  <span className="text-white/80 group-hover:text-white">Telegram</span>
                </a>

                <a href="mailto:support@lshark.net" className="group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#00C3FD] to-[#0194FE] flex items-center justify-center mx-auto mb-2 transition-transform transform group-hover:scale-110">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z" />
                    </svg>
                  </div>
                  <span className="text-white/80 group-hover:text-white">Contact</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative blur glow at bottom */}
      <div
        className="absolute left-1/2 transform -translate-x-1/2 bottom-[-100px] z-[-1]"
        style={{
          width: "600px",
          height: "100px",
          background: "radial-gradient(ellipse at center, rgba(0,148,254,0.2) 0%, rgba(16,38,68,0) 70%)",
          borderRadius: "50%",
          filter: "blur(40px)",
        }}
      />
    </section>
  );
}