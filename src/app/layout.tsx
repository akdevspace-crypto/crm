import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Navbar } from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ElderCare CRM | Enterprise Agent Dashboard",
  description: "Omnichannel enterprise CRM for elderly care operations.",
};

import { SocketProvider } from "@/providers/SocketProvider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}>
        <SocketProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
              <Navbar />
              <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-black/20 p-8 relative">
                {children}
              </main>
            </div>
          </div>
        </SocketProvider>
      </body>
    </html>
  );
}
