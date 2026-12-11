import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victor Nyama — Creative Technologist",
  description:
    "The portfolio of Victor Nyama: building digital experiences through code, design, and creative thinking."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
