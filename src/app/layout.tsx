import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quick Discount — Discover Great Places & Enjoy Better Deals",
  description: "Find trusted local businesses, explore authentic reviews, and enjoy verified neighborhood savings with Quick Discount.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-[#222222] font-body antialiased selection:bg-[#e60023] selection:text-white">
        {children}
      </body>
    </html>
  );
}
