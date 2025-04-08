import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import SharkBackground from "../components/SharkBackground";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
  display: 'swap',
})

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
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased relative min-h-screen`}
      >
        <SharkBackground />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}