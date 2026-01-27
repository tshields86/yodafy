import type { Metadata } from "next";
import { Jura } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const jura = Jura({
  variable: "--font-jura",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Yodafy - Transform Lyrics into Yoda's Wisdom",
  description: "Transform song lyrics into Yoda's distinctive speech pattern. May the music be with you!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${jura.className} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
