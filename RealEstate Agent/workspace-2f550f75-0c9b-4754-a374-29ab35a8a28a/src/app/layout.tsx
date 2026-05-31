import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Marcus Sterling | Dubai Luxury Real Estate",
  description: "Personal luxury real estate advisory in Dubai by Marcus Sterling, Senior Property Consultant specializing in Palm Jumeirah, Downtown Dubai, Emirates Hills, Dubai Hills, DIFC, and Bluewaters.",
  keywords: ["Dubai luxury real estate", "Marcus Sterling", "Palm Jumeirah", "Emirates Hills", "Dubai Hills", "off-plan Dubai", "real estate agent"],
  authors: [{ name: "Marcus Sterling" }],
  icons: {
    icon: "/images/logo-agent.png",
  },
  openGraph: {
    title: "Marcus Sterling | Dubai Luxury Real Estate",
    description: "Your Vision. My Expertise. Dubai's Finest Properties.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
