import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TitipTahu — Temukan yang Hilang",
  description: "Platform Lost & Found dengan Smart Matching dan SecureClaim.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
