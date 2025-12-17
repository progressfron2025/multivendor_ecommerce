// Next.js

import type { Metadata } from "next";
import { Geist, Geist_Mono, Barlow } from "next/font/google";

// Global css
import "./globals.css";
import { ThemeProvider } from "next-themes";

// FONTS

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const barlowFont = Barlow({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-barlow",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// MetaData

export const metadata: Metadata = {
  
  title: "Shopping",
  description:
    "Welcome to GoShop , your ultimate destination for seamless online shopping! Discover a vast array of products of from trusted sellers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${barlowFont.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
