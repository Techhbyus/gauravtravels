import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import { Poppins, Inter } from "next/font/google";

export const metadata: Metadata = {
  title: "TravelWorld",
  description: "Explore amazing destinations around the world.",
};
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-heading",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <Navbar />

        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}