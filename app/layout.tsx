import type { Metadata } from "next";
import { Inter, Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import InquiryModal from "@/components/InquiryModal";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "PolicyBond Insurance Marketing Pvt Ltd | Insurance Solutions in Mumbai",
  description: "Explore insurance solutions and professional assistance from PolicyBond Insurance Marketing Pvt Ltd in Mumbai. Get guidance for life, health, motor and general insurance needs.",
  keywords: ["Insurance company Mumbai","Life insurance Mumbai","Health insurance Mumbai","Motor insurance Mumbai","General insurance Mumbai","Insurance advisor Mumbai"],
  openGraph: {
    title: "PolicyBond Insurance Marketing Pvt Ltd | Insurance Solutions in Mumbai",
    description: "Explore insurance solutions and professional assistance from PolicyBond Insurance Marketing Pvt Ltd in Mumbai.",
    type: "website",
    locale: "en_IN",
  },
  metadataBase: new URL("https://policybond.vercel.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable} ${playfair.variable} h-full antialiased`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
      </head>
      <body className="min-h-full flex flex-col bg-white overflow-x-hidden">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
        <InquiryModal />
      </body>
    </html>
  );
}
