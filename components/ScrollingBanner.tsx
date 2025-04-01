import React from "react";

export default function ScrollingBanner() {
  // Itens do banner com espaçamento consistente (mx-3)
  const bannerItems = (
    <>
      <div className="inline-flex items-center justify-center px-4 mx-3 font-inter font-black text-3xl text-white h-10">
        20% OFF
      </div>
      <div className="inline-flex items-center justify-center px-4 mx-3 font-inter font-black text-3xl text-white h-10 border-2 border-white">
        $SHARK®
      </div>
    </>
  );

  // Cria cópias suficientes para preencher a largura do banner
  const bannerContent = Array(5)
    .fill(0)
    .map((_, index) => (
      <React.Fragment key={index}>{bannerItems}</React.Fragment>
    ));

  return (
    <div className="fixed w-full bottom-0 left-0 z-10">
      <div className="bg-[#003861] h-16 overflow-hidden">
        <div className="relative w-full h-full">
          {/* Removido gap-x-6 para espaçamento consistente */}
          <div className="scrolling-banner flex items-center absolute top-0 left-0 h-full">
            {bannerContent}
          </div>
          
          <div className="scrolling-banner flex items-center absolute top-0 h-full">
            {bannerContent}
          </div>
        </div>
      </div>
    </div>
  );
}