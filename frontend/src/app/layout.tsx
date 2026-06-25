import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/Providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const SITE_URL = "https://machoshmaghor.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Ma Choshma Ghor | Premium Eyewear for Every Vision",
    template: "%s | Ma Choshma Ghor",
  },
  description:
    "Shop premium sunglasses, power glasses, and contact lenses at Ma Choshma Ghor — Bangladesh's trusted optical store. Genuine UV protection, prescription accuracy, and fast nationwide delivery.",
  keywords: [
    "Ma Choshma Ghor",
    "eyewear Bangladesh",
    "sunglasses Bangladesh",
    "power glasses Bangladesh",
    "contact lenses Bangladesh",
    "optical shop Dhaka",
  ],
  authors: [{ name: "Ma Choshma Ghor" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Ma Choshma Ghor",
    title: "Ma Choshma Ghor | Premium Eyewear for Every Vision",
    description:
      "Premium sunglasses, power glasses, and contact lenses — trusted across Bangladesh.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Ma Choshma Ghor" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ma Choshma Ghor | Premium Eyewear for Every Vision",
    description: "Premium sunglasses, power glasses, and contact lenses — trusted across Bangladesh.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
