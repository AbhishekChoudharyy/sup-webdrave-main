import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import Script from "next/script";
import MetaPixelEvents from "@/components/SEO/MetaPixelEvents";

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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  title: {
    default: "SUP | Premium UGC & Social Media Marketing Agency in India",
    template: "%s | SUP"
  },
  description: "Scale your brand with India's top UGC & social media marketing agency. High-converting creator videos, organic social growth, and performance ads.",
  metadataBase: new URL("https://www.socialupmarketing.in"),
  alternates: {
    canonical: "https://www.socialupmarketing.in",
    types: {
      "application/rss+xml": "https://www.socialupmarketing.in/rss.xml",
    },
  },
  openGraph: {
    title: "SUP | Premium UGC & Social Media Marketing Agency in India",
    description: "Scale your brand with India's top UGC & social media marketing agency. High-converting creator videos, organic social growth, and performance ads.",
    url: "https://www.socialupmarketing.in",
    siteName: "SUP",
    images: [
      {
        url: "/SUP_logo.png", 
        width: 1200,
        height: 630,
        alt: "SUP Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SUP | Premium UGC & Social Media Marketing Agency in India",
    description: "Scale your brand with India's top UGC & social media marketing agency. High-converting creator videos, organic social growth, and performance ads.",
    images: ["/SUP_logo.png"],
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
    icon: "/SUP_logo_black.png",
    shortcut: "/SUP_logo_black.png",
    apple: "/SUP_logo_black.png",
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const gtmId = process.env.NEXT_PUBLIC_GTM_ID;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

  const showGTM = gtmId && gtmId !== "GTM-PLACEHOLDER";
  const showGA = gaId && gaId !== "G-PLACEHOLDER";
  const showPixel = pixelId && pixelId !== "PIXEL-PLACEHOLDER";

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="alternate" type="application/rss+xml" title="SUP Insights & Updates RSS Feed" href="/rss.xml" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Google Preferred Source script */}
        <Script
          id="google-preferred-source-script"
          src="https://news.google.com/swg/js/v1/publisher.js"
          strategy="lazyOnload"
        />

        {/* Google Tag Manager (noscript) */}
        {showGTM && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
            />
          </noscript>
        )}

        {/* Facebook Pixel (noscript) */}
        {showPixel && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}

        {/* Client-side Facebook Pixel dynamic page views tracking */}
        {showPixel && <MetaPixelEvents />}

        {/* Google Tag Manager (script) */}
        {showGTM && (
          <Script id="gtm-script" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}

        {/* Google Analytics (GA4) */}
        {showGA && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}');`}
            </Script>
          </>
        )}

        {/* Facebook Pixel (script) */}
        {showPixel && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window, document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');`}
          </Script>
        )}

        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
