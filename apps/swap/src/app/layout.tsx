import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import "@repo/ui/styles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swap",
  description: "Swap",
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
                "bg-white text-black border rounded-2xl shadow-xl px-4 py-3",
              title: "text-black text-lg font-semibold",
              description: "text-black text-base",
              icon: "size-5 text-green-500",
              closeButton: "text-gray-500 hover:text-black",
            },
          }}
        />
      </body>
    </html>
  );
}
