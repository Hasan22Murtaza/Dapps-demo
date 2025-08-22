import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "@repo/ui/styles";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dashboard - HyperVent",
  description: "HyperVent Dashboard - Monitor and manage your DeFi activities",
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
        suppressHydrationWarning={true}
      >
        {children}
        <Toaster
          closeButton
          position="top-right"
          expand
          toastOptions={{
            classNames: {
              toast:
                "bg-white text-black border rounded-2xl shadow-xl px-3 py-2 sm:px-4 sm:py-3",
              title: "text-black text-sm sm:text-lg font-semibold",
              description: "text-black text-xs sm:text-base",
              icon: "size-4 sm:size-5 text-green-500",
              closeButton: "text-gray-500 hover:text-black size-4 sm:size-5",
            },
          }}
        />
      </body>
    </html>
  );
}
