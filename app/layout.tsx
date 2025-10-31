import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "RealView Lab | Authentic Amazon Review Solutions",
  description: "Built by former Amazon architects. We provide verified, compliant product reviews that drive growth for Amazon sellers through real user experiences and algorithmic expertise.",
  keywords: ["Amazon reviews", "product reviews", "e-commerce", "Amazon sellers", "authentic reviews"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
