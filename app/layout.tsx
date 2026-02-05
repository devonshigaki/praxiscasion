import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Praxis Caisson Defense Technologies",
  description:
    "We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support. Command the Future. Own the Advantage.",
  keywords: [
    "defense technology",
    "government contractor",
    "enterprise readiness",
    "venture integration",
    "healthcare delivery",
    "mission success",
  ],
    generator: 'v0.app'
};

export const viewport: Viewport = {
  themeColor: "#1a1a1f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
