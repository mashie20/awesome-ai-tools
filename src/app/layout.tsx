import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Awesome AI Tools",
  description: "A curated list of awesome AI tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <header className="bg-gray-950 text-white p-4">
          <nav className="container mx-auto flex justify-between items-center">
            <Link href="/" className="font-bold text-2xl">
              Awesome AI Tools
            </Link>
            <div className="space-x-4">
              <Link href="/" className="text-gray-300 hover:text-white">
                Home
              </Link>
              <Link href="/image" className="text-gray-300 hover:text-white">
                Image Tools
              </Link>
              <Link href="/marketing" className="text-gray-300 hover:text-white">
                Marketing Tools
              </Link>
            </div>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}
