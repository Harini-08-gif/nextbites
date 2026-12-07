import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NextBites · Quick recipes you'll actually cook",
  description: "Browse recipes, search ingredients, and cook step-by-step with NextBites.",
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