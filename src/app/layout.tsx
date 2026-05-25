import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mehdi-Fadaei",
  description: "code-challenge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="h-full antialiased">
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
