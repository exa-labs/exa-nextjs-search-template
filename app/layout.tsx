import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Exa API Starter",
  description: "Exa instant, deep, and contents examples for Next.js.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
