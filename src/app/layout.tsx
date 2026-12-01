import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pick Discount",
  description: "Discover trusted local businesses, explore community reviews, and find verified neighborhood deals on Pick Discount.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-white text-[#222222] font-body antialiased selection:bg-[#e60023] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
