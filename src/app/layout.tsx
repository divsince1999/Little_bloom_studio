import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "@/styles/global.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/layout/PageTransition";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Little Bloom Studio — Newborn, Baby & Maternity Photography by Ketan Kachariya",
    template: "%s | Little Bloom Studio",
  },
  description:
    "Fine-art newborn photography, pregnancy maternity sessions, kids milestone shoots, and family portraiture by Ketan Kachariya at Little Bloom Studio.",
  keywords: [
    "Newborn Photography",
    "Maternity Photography",
    "Baby Studio Shoot",
    "Kids Photography",
    "Little Bloom Studio",
    "Ketan Kachariya",
    "1st Birthday Cake Smash",
  ],
  authors: [{ name: "Ketan Kachariya" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://littlebloomstudio.com",
    title: "Little Bloom Studio — Fine Art Newborn & Maternity Photography",
    description:
      "Fine-art newborn, maternity, and family portraiture by Ketan Kachariya.",
    siteName: "Little Bloom Studio",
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
    <html lang="en" className={`${inter.variable} ${playfair.variable} dark`}>
      <body className={`${inter.variable} ${playfair.variable}`}>
        <SmoothScroll>
          <Navbar />
          <main className="flex-grow">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
