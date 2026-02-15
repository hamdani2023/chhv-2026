import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

/* ===== GLOBAL CSS (App Router rule: import only here) ===== */
import "./globals.css";

/* ===== Additional Global Styles ===== */
import "./css/navbar.css";
import "./css/header.css";
import "./css/hero.css";
import "./css/about.css";
import "./css/submission.css";
import "./css/committee.css";
import "./css/importantdates.css";
import "./css/contact.css";
import "./css/topics.css";
import "./css/footer.css";

/* ===== Google Fonts ===== */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/* ===== Metadata ===== */
export const metadata: Metadata = {
  title: "GCGH-2026",
  description: "Global Conference on Green Horizons 2026",
};

/* ===== Root Layout ===== */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
