import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sports Betting Analytics",
  description: "AI-Powered Predictions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
