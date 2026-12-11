
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MovieFlix - Streaming Experience",
  description: "Discover movies with a beautiful Liquid Glass interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
