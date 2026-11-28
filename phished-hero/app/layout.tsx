import type { Metadata } from "next";
import { Geist, Geist_Mono, Quicksand } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
/* The PHISHED wordmark keeps the original brand face (Brand/Wordmark style in Figma). */
const quicksand = Quicksand({ variable: "--font-quicksand", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Phished · Hero directions",
  description: "Three hero directions for Phished: A (the catch), B (the platform tour) and B Bold.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${quicksand.variable}`}>
      <body>{children}</body>
    </html>
  );
}
