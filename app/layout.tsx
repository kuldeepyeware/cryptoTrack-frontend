import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CryptoTrack — Portfolio Tracker",
  description:
    "Track your cryptocurrency portfolio in real-time with live prices, profit/loss analytics, and beautiful visualizations.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#6366f1",
          colorBackground: "#111827",
          colorInputBackground: "#1e293b",
          colorInputText: "#e8eaf0",
          colorText: "#e8eaf0",
          colorTextSecondary: "#94a3b8",
          colorDanger: "#ef4444",
          colorTextOnPrimaryBackground: "white",
          colorNeutral: "white",
          borderRadius: "0.75rem",
        },
      }}
    >
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen`}
          suppressHydrationWarning
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
