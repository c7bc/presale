import type { Metadata } from "next";
import { Poppins } from "next/font/google";
// import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import SharkBackground from "../components/SharkBackground";
import ClientProviders from "../components/client-providers";
import { Toaster } from 'react-hot-toast';

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "LoanShark",
  description: "LoanShark presale.",
  viewport: "width=device-width, initial-scale=1.0, maximum-scale=1.0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${poppins.variable} antialiased relative min-h-screen`}
      >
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