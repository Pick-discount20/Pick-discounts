import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Directory",
  description: "Discover trusted local businesses, explore community reviews, and find verified neighborhood deals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-[#131b1a] text-[#e8efed] font-body antialiased selection:bg-[#e60023] selection:text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
