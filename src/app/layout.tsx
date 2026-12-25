import "./globals.css";
import type { Metadata } from "next";
import { MicrosoftClarity } from "../components/MicrosoftClarity";

const SITE_URL = "https://ledger-pulse-five.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "LedgerPulse — Know Your Real Profit. Grow Smarter.",
    template: "%s | LedgerPulse",
  },
  description:
    "Multi-channel e-commerce profit & margin tracker for Shopify, Etsy, and POD sellers. Track real-time COGS, platform fees, Meta & Google ad spend, and true net profit in USD, GBP, EUR, and PKR.",
  keywords: [
    "ecommerce profit tracker",
    "shopify profit calculator",
    "etsy fee calculator",
    "cogs tracker",
    "net margin calculator",
    "LedgerPulse",
  ],
  openGraph: {
    title: "LedgerPulse — Know Your Real Profit. Grow Smarter.",
    description:
      "Track real-time COGS, Shopify & Etsy fees, and Meta/Google ad spend to see your true SKU-level net profit.",
    url: SITE_URL,
    siteName: "LedgerPulse",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LedgerPulse — Know Your Real Profit. Grow Smarter.",
    description:
      "Real-time net profit, COGS, fee reconciliation, and ad spend analytics for Shopify & Etsy sellers.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#090d16] text-slate-100 antialiased font-sans">
        <MicrosoftClarity />
        {children}
      </body>
    </html>
  );
}
