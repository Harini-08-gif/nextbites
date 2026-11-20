import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites · Quick recipes you'll actually cook",
  description: "A tiny recipe app built with Next.js.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="navbar">
          <strong>NextBites</strong>
        </nav>
        {children}
      </body>
    </html>
  );
}