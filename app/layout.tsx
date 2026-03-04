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
  title: "Praxis Casion Defense Technologies",
  description:
    "We serve as the essential bridge between government program offices, innovative technology developers, and the end users they support. Command the Future. Own the Advantage.",
  icons: {
    icon: [
      {
        url: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%231a1a1f'/%3E%3Ctext x='50' y='65' font-size='50' text-anchor='middle' fill='white' font-family='serif'%3EP%3C/text%3E%3C/svg%3E",
        type: "image/svg+xml",
      },
    ],
  },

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
