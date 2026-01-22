import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from 'next/link';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { DataProvider } from "@/context/Context";
import { ThemeProviderr } from "@/components/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "NeatJSON",
    template: "%s | NeatJSON",
  },
  description: "NeatJSON is a JSON Formatter which can validate and format JSON data in real time",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-lightbg text-black dark:bg-darkbg dark:text-white `}
      >

     <ThemeProviderr>
       <DataProvider>
          <div className="flex flex-col min-h-screen w-full">
        <Header />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
        </div>
      </DataProvider>
     </ThemeProviderr>
      </body>
    </html>
  );
}
