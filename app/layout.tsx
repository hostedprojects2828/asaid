import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ASAID Architects | Kerala",
    template: "%s | ASAID Architects",
  },
  description:
    "ASAID Architects is a Kerala-based architectural firm crafting spaces that blend contemporary design with the rich cultural and natural heritage of Kerala.",
  keywords: [
    "architecture",
    "Kerala",
    "architects",
    "design",
    "sustainable",
    "contemporary",
    "ASAID",
  ],
  openGraph: {
    title: "ASAID Architects | Kerala",
    description:
      "Crafting spaces that blend contemporary design with Kerala's rich cultural heritage.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
