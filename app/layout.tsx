
import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SharkBackground from "../components/SharkBackground";
import ClientProviders from "../components/client-providers";
import { Toaster } from 'react-hot-toast';
import dynamic from "next/dynamic";

// Import Analytics with no SSR
const Analytics = dynamic(() => import("../components/Analytics"), {
  ssr: false
});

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
      <body className={`${poppins.variable} antialiased relative min-h-screen`}>
        {/* Analytics with no SSR */}
        <Analytics />
        
        <ClientProviders>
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