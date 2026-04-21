import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
  preload: true,
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0A0A09",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://layar.vercel.app"
  ),
  title: {
    default: "Layar: Invoice Tokenization for Eastern Indonesia's Trade",
    template: "%s | Layar",
  },
  description:
    "Layar tokenizes SME trade invoices backed by real-time IoT cargo data on the NLE. SMEs get working capital in 14 minutes. Investors earn 12.4% APY from real-world assets.",
  keywords: [
    "invoice tokenization",
    "RWA",
    "NLE Indonesia",
    "SME financing",
    "Solana",
    "trade finance",
    "Eastern Indonesia",
  ],
  authors: [{ name: "Layar" }],
  creator: "Layar",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://layar.vercel.app",
    siteName: "Layar",
    title: "Layar: Invoice Tokenization for Eastern Indonesia's Trade",
    description:
      "SMEs get working capital in 14 minutes. Investors earn 12.4% APY. Backed by IoT cargo data and Indonesia's National Logistics Ecosystem.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Layar: Invoice Tokenization for Eastern Indonesia's Trade",
    description:
      "14-minute SME disbursement. 12.4% investor APY. IoT-verified cargo on Solana.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <body className="bg-[#FAFAF9] text-[#1C1C1A] antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
