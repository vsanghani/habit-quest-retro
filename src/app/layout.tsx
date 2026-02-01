import type { Metadata, Viewport } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-retro",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#050505",
};

export const metadata: Metadata = {
  title: "HabitQuest Retro | Gamified Habit Tracker",
  description: "Power your Digital Familiar with consistent habits. A retro-styled gamified habit tracker with XP, levels, and evolution.",
  keywords: ["habit tracker", "gamification", "retro", "arcade", "productivity"],
  authors: [{ name: "HabitQuest" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body className={`${pressStart.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
