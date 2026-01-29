import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Skjønnhetshuset | Skjønnhetssalong i Brumunddal",
  description:
    "Skjønnhetshuset er en skjønnhetssalong i Brumunddal som tilbyr permanent makeup, vippe extensions, spraytan, negler og mer. Sett av litt tid til deg selv.",
  keywords: [
    "skjønnhetssalong",
    "Brumunddal",
    "permanent makeup",
    "vippe extension",
    "spraytan",
    "negler",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="no" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-body antialiased min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
