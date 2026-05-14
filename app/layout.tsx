import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";

// Swiper CSS
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-coverflow";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SUP | Social Media Marketing Agency",
    template: "%s | SUP"
  },
  description: "We help brands grow through authentic UGC and social media strategies.",
  metadataBase: new URL("https://supwebdrave.com"), // User should update this if the domain is different
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SUP | Social Media Marketing Agency",
    description: "We help brands grow through authentic UGC and social media strategies.",
    url: "https://supwebdrave.com",
    siteName: "SUP Webdrave",
    images: [
      {
        url: "/images/metaLogo.png",
        width: 800,
        height: 600,
        alt: "SUP Webdrave Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SUP | Social Media Marketing Agency",
    description: "We help brands grow through authentic UGC and social media strategies.",
    images: ["/images/metaLogo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
