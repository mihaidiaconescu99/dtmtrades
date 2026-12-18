import type { Metadata } from "next";
import { Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/navbar";
import AmbientGlow from "@/components/AmbientGlow";
import GiveawayToast from "@/components/GiveawayToast";

export const metadata: Metadata = {
  title: "DTM Trades",
  description: "Ultra-premium trading insights",
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#dcdcdc',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <AmbientGlow />
        <Navbar />
        {children}
        <GiveawayToast />
      </body>
    </html>
  );
}
