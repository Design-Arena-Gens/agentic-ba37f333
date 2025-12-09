import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hinglish Story Title Generator",
  description: "Generate compelling YouTube video titles in Hinglish for fairy tale channels",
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
