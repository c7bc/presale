"use client";
import { useEffect } from 'react';

export default function Analytics() {
  useEffect(() => {
    // Load Google Analytics
    const script1 = document.createElement('script');
    script1.src = "https://www.googletagmanager.com/gtag/js?id=AW-17015428475";
    script1.async = true;
    document.head.appendChild(script1);

    // Initialize gtag
    window.dataLayer = window.dataLayer || [];
    function gtag(...args: any[]) {
      window.dataLayer.push(arguments);
    }
    gtag('js', new Date());
    gtag('config', 'AW-17015428475');
    
    console.log("Google Ads script manually injected");
    
    // Hotjar setup
    (function(h: any,o: any,t: any,j: any,a: any,r: any){
      h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
      h._hjSettings={hjid:6401030,hjsv:6};
      a=o.getElementsByTagName('head')[0];
      r=o.createElement('script');r.async=1;
      r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
      a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
    
    console.log("Hotjar script manually injected");
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  return null; // This component doesn't render anything
}