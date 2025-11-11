import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import TabBar from "@/components/TabBar";
import HeaderUser from "@/components/HeaderUser";
import CartBadge from "@/components/CartBadge";
import ToastHost from "@/components/Toast";
import BackButton from "@/components/BackButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Delivery Demo",
  description: "Demo móvil sin backend",
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-100`}
      >
        <div className="min-h-dvh w-full flex items-center justify-center p-4 bg-[radial-gradient(60%_120%_at_50%_0%,#fff7ed,transparent_70%)]">
          {/* Phone frame */}
          <div className="relative w-[390px] max-w-full h-[844px] max-h-dvh bg-[var(--surface)] rounded-[32px] shadow-2xl border border-zinc-200 overflow-hidden">
            {/* Notch */}
            <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 h-6 w-40 bg-black/90 rounded-b-2xl z-20" />
            {/* App header */}
            <header className="sticky top-0 z-10 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-zinc-100">
              <div className="pt-6" />
              <div className="px-4 py-3 flex items-center justify-between">
                <h1 className="text-lg font-semibold tracking-tight flex items-center">
                  <BackButton />
                  <span className="text-[var(--brand)]">Delivery</span> Demo
                </h1>
                <div className="flex items-center gap-4">
                  <HeaderUser />
                  <CartBadge />
                </div>
              </div>
            </header>
            {/* Content area */}
            <main className="h-full pb-16 overflow-y-auto">
              {children}
            </main>
            {/* Toasts */}
            <ToastHost />
            {/* Bottom tab bar */}
            <div className="absolute bottom-0 inset-x-0 bg-white/90 backdrop-blur border-t border-zinc-100">
              <TabBar />
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
