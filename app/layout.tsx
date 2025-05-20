import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SharkBackground from "../components/SharkBackground";
import ClientProviders from "../components/client-providers";
import { DisableConsole } from "./lib/disableConsole"; 
import { Toaster } from 'react-hot-toast';

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "LoanShark | Presale is Live",
  description: "Join the LoanShark presale now. The revolutionary GameFi lending platform with competitive rates, flexible terms, and seamless user experience.",
  keywords: ["LoanShark", "presale", "token sale", "crypto presale", "GameFi", "lending platform", "blockchain", "cryptocurrency", "investment", "token"],
  authors: [{ name: "LoanShark Team" }],
  creator: "LoanShark",
  publisher: "LoanShark Finance",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://presale.lshark.net'),
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "LoanShark Presale | Limited Time Opportunity",
    description: "Don't miss the exclusive LoanShark token presale. Be among the first investors in the next generation of DeFi lending platforms.",
    url: 'https://presale.lshark.net',
    siteName: 'LoanShark Finance',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/img/og.png',
        width: 1200,
        height: 630,
        alt: 'LoanShark Presale',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "LoanShark Presale is Live | Early Access Opportunity",
    description: "Secure your position in the future of DeFi lending. Join the LoanShark presale today for exclusive benefits and early investor rewards.",
    creator: '@loanshark_finance',
    images: ['/img/og.png'],
  },
  viewport: "width=device-width, initial-scale=1.0, maximum-scale=1.0",
  icons: {
    icon: [
      { url: '/img/logo.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/img/logo.svg', sizes: '512x512', type: 'image/svg+xml'},
    ],
  },
  manifest: '/site.webmanifest',
  category: 'finance',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
<<<<<<< HEAD
      {/* Google tag (gtag.js) */}
      <Script src="https://www.googletagmanager.com/gtag/js?id=AW-17015428475" strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'AW-17015428475');
        `}
      </Script>
      <Script id="hotjar-script" strategy="afterInteractive">
        {`
          (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:6401030,hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `}
      </Script>
      {/* Twitter Pixel */}
      <Script id="twitter-pixel" strategy="afterInteractive">
        {`
          !function(e,t,n,s,u,a){
            e.twq||(s=e.twq=function(){
              s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
            },s.version='1.1',
            s.queue=[],
            u=t.createElement(n),
            u.async=!0,
            u.src='//static.ads-twitter.com/uwt.js',
            a=t.getElementsByTagName(n)[0],
            a.parentNode.insertBefore(u,a))
          }(window,document,'script');
          twq('init', 'pqtzz');
          twq('track', 'PageView');
        `}
      </Script>
      <body
        className={`${poppins.variable} antialiased relative min-h-screen`}
      >
=======
      <head>
        {/* Google Ads tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17015428475"
          strategy="beforeInteractive"
        />
        <Script id="google-ads" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17015428475');
          `}
        </Script>

        {/* Hotjar */}
        <Script id="hotjar-script" strategy="afterInteractive">
          {`
            (function(h,o,t,j,a,r){
              h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
              h._hjSettings={hjid:6401030,hjsv:6};
              a=o.getElementsByTagName('head')[0];
              r=o.createElement('script');r.async=1;
              r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
              a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
        </Script>
      </head>
      <body className={`${poppins.variable} antialiased relative min-h-screen`}>
>>>>>>> 2757dbc6cbcb057d5376e953da043022751c4019
        <ClientProviders>
          <DisableConsole />
          <SharkBackground />
          <div className="relative z-10">
            <Toaster position="bottom-center" />
            {children}
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}