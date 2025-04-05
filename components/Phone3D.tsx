import React, { useState, useEffect } from "react";

export default function Phone3D() {
  // Initial angles
  const initialAngleY = -35;
  const initialAngleX = 10;

  // States to control angles dynamically
  const [angleY, setAngleY] = useState(initialAngleY);
  const [angleX, setAngleX] = useState(initialAngleX);
  // State to toggle between connected/disconnected wallet view
  const [walletConnected, setWalletConnected] = useState(false);
  // State for investment amount
  const [investAmount, setInvestAmount] = useState(1);
  // State to detect if on mobile
  const [isMobile, setIsMobile] = useState(false);

  // Check if device is mobile on component mount
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkIfMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Functions for mouse events
  const handleMouseEnter = () => {
    if (isMobile) {
      setAngleY(0);
      setAngleX(0);
    } else {
      setAngleY(-5);
      setAngleX(2);
    }
  };

  const handleMouseLeave = () => {
    setAngleY(initialAngleY);
    setAngleX(initialAngleX);
  };

  // Toggle wallet connection
  const toggleWalletConnection = () => {
    setWalletConnected(!walletConnected);
  };

  // Dynamic calculation of border
  const borderRightWidth = Math.abs(angleY) > 0 ? `${Math.abs(angleY) / 2}px` : "10px";
  const borderRightColor = angleY < 0 ? "rgba(0,0,0,0.5)" : "rgba(0,0,0,0.2)";
  const borderLeftColor = "rgba(0,0,0,0.2)";
  const borderLeftWidth = angleY > 0
    ? `${Math.abs(angleY) / 2}px`
    : `${Math.max(2, 10 - Math.abs(angleY) / 5)}px`;

  return (
    <div
      className="relative w-full max-w-[300px] md:max-w-[330px] lg:max-w-[350px] z-10 ml-auto"
      style={{ perspective: "1000px" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Softer blue glow behind phone */}
      <div className="absolute -z-10 w-[110%] h-[103%] -left-[5%] -top-[1.5%] bg-[#0155AE] opacity-15 rounded-[60px] blur-xl"></div>

      {/* Bottom shadow */}
      <div
        className="absolute -z-10 w-[260px] h-[30px] left-[20px] bottom-[-20px] bg-black opacity-30 rounded-full blur-lg md:w-[280px] lg:w-[300px]"
        style={{
          transform: `translateX(${-70}px) translateY(${20}px)`,
        }}
      ></div>

      {/* Ambient light reflection */}
      <div className="absolute -z-10 w-[60%] h-[30%] left-[50%] top-[-13%] bg-[#0176CA] opacity-12 rounded-full blur-2xl"></div>

      {/* Main phone body with 3D rotation and smooth transition */}
      <div
        className="relative w-full aspect-[1/2] bg-blue-900 rounded-[40px] shadow-[0_10px_40px_-5px_rgba(0,30,60,0.7)] flex items-center justify-center overflow-hidden backdrop-blur-sm"
        style={{
          transform: `rotateY(${angleY}deg) rotateX(${angleX}deg)`,
          transformStyle: "preserve-3d",
          transition: "all 1.5s ease",
          borderRight: `${borderRightWidth} solid ${borderRightColor}`,
          borderLeft: `${borderLeftWidth} solid ${borderLeftColor}`,
          borderTop: "10px solid rgba(0,0,0,0.2)",
          borderBottom: "10px solid rgba(0,0,0,0.2)",
          boxShadow:
            "0 5px 40px -12px rgba(1, 148, 254, 0.5), inset 0 1px 20px rgba(255, 255, 255, 0.15)",
        }}
      >
        {/* Screen */}
        <div
          className="w-[90%] h-[95%] bg-[#001428] rounded-[30px] flex flex-col items-center justify-between p-5"
          style={{
            boxShadow: "inset 0 0 10px rgba(0, 0, 0, 0.8)",
            transformStyle: "preserve-3d",
            backgroundImage: "linear-gradient(to bottom, #001c38, #001428)",
          }}
        >
          {!walletConnected ? (
            // Wallet Not Connected View
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Logo and Phase */}
              <div className="text-center w-full">
                <h2 className="font-bold text-xl text-white mb-1">$SHARK</h2>
                <div className="inline-block bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-4 py-1 rounded-full">
                  <p className="text-white text-sm font-bold">PHASE 1</p>
                </div>
              </div>

              {/* Current Price */}
              <div className="text-center">
                <p className="text-white/50 text-xs">Current Price</p>
                <h3 className="text-white text-2xl font-bold">$0.01</h3>
                <div className="flex justify-center space-x-2 mt-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </div>

              {/* Connect Wallet Button */}
              <button 
                onClick={toggleWalletConnection}
                className="w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold"
                style={{
                  boxShadow: "0 5px 15px -5px rgba(1, 148, 254, 0.7)",
                }}
              >
                Connect Wallet
              </button>

              {/* Price Increase Info */}
              <div className="w-full bg-[#0a2541] rounded-xl p-3 text-center">
                <p className="text-white/70 text-[10px] mb-1">Price increases to $0.10 in:</p>
                <p className="text-white text-xs font-bold">14 days 6 hours</p>
                <button 
                  className="w-full py-2 mt-2 rounded-[8px] bg-gray-700/40 text-white/50 text-[10px] font-bold cursor-not-allowed"
                >
                  Connect wallet first
                </button>
              </div>
            </div>
          ) : (
            // Wallet Connected View
            <div
              className="w-full h-full flex flex-col items-center justify-between py-4"
              style={{
                transform: "translateZ(1px)",
                transformStyle: "preserve-3d",
              }}
            >
              {/* Header with Balance */}
              <div className="w-full flex justify-between items-center">
                <div>
                  <p className="text-white/50 text-[10px]">Your Balance</p>
                  <p className="text-white text-sm font-bold">125.45 SOL</p>
                </div>
                <div 
                  className="bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] px-3 py-1 rounded-full"
                  onClick={toggleWalletConnection}
                >
                  <p className="text-white text-xs font-bold">Disconnect</p>
                </div>
              </div>

              {/* Title */}
              <div className="text-center w-full mt-2">
                <h2 className="font-bold text-lg text-white mb-1">$SHARK Presale</h2>
                <p className="text-white/50 text-xs">Current Price: $0.01</p>
              </div>

              {/* Amount Input */}
              <div className="w-full bg-[#0a2541]/50 rounded-xl p-3">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-white/70 text-[10px]">Amount to invest:</p>
                  <p className="text-white text-xs font-bold">{investAmount} SOL</p>
                </div>
                
                <input 
                  type="range" 
                  min="0.1" 
                  max="10" 
                  step="0.1" 
                  value={investAmount}
                  onChange={(e) => setInvestAmount(parseFloat(e.target.value))}
                  className="w-full h-1 bg-[#0a2541] rounded-lg appearance-none cursor-pointer"
                  style={{
                    backgroundImage: "linear-gradient(to right, #00C3FD, #0194FE)",
                    backgroundSize: `${(investAmount/10)*100}% 100%`,
                    backgroundRepeat: "no-repeat"
                  }}
                />
                
                {/* Details */}
                <div className="mt-3 text-[10px]">
                  <div className="flex justify-between text-white/70">
                    <span>You&lsquo;ll receive:</span>
                    <span className="text-white">{investAmount * 10000} $SHARK</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span>SOL Price:</span>
                    <span className="text-white">$100.00</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span>Est. value at launch:</span>
                    <span className="text-white">$5000.00</span>
                  </div>
                  <div className="flex justify-between text-white/70 mt-1">
                    <span>Potential ROI:</span>
                    <span className="text-green-400">+4900%</span>
                  </div>
                </div>
              </div>

              {/* Buy Button */}
              <button 
                className="w-full py-3 rounded-[12px] bg-gradient-to-tr from-[#00C3FD] via-[#0194FE] to-[#0284E2] text-white text-sm font-bold"
                style={{
                  boxShadow: "0 5px 15px -5px rgba(1, 148, 254, 0.7)",
                }}
              >
                Buy with {investAmount} SOL
              </button>

              {/* Price Increase Info */}
              <div className="w-full text-center">
                <p className="text-white/70 text-[10px]">Price increases to $0.10 in:</p>
                <p className="text-white text-xs font-bold">14 days 6 hours</p>
              </div>
            </div>
          )}
        </div>

        {/* Top speaker */}
        <div
          className="absolute top-3 w-16 h-2 bg-blue-700 rounded-full"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Light reflection on glass */}
        <div
          className="absolute top-0 left-0 right-0 h-[100px] bg-gradient-to-b from-white to-transparent opacity-[0.03] rounded-t-[30px]"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Side button */}
        <div
          className="absolute -right-[12px] top-[140px] w-[3px] h-[50px] bg-blue-700 rounded-l-none rounded-r-md"
          style={{ transformStyle: "preserve-3d" }}
        ></div>

        {/* Volume buttons */}
        <div
          className="absolute -left-[12px] top-[120px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
          style={{ transformStyle: "preserve-3d" }}
        ></div>
        <div
          className="absolute -left-[12px] top-[160px] w-[3px] h-[30px] bg-blue-700 rounded-l-md rounded-r-none"
          style={{ transformStyle: "preserve-3d" }}
        ></div>
      </div>
    </div>
  );
}