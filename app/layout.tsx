import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ImpactShift — Infrastructure kepercayaan untuk proyek berbasis outcome",
  description: "ImpactShift menghubungkan UMKM dan komunitas dengan talenta muda melalui proyek berbasis hasil yang terstandar dan aman.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${jakarta.variable} ${inter.variable} font-jakarta antialiased bg-warm text-navy`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
