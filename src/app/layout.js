import NavigationLoader from '@/components/NavigationLoader';
import { Suspense } from 'react';
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import UserProvider from "@/components/UserProvider";
import { ToastProvider } from "@/components/Toast";
import BackToTop from "@/components/BackToTop";
import SkipLink from "@/components/SkipLink";
import WebVitals from "@/components/WebVitals";
import CookieBanner from "@/components/CookieBanner";
import StructuredData from "@/components/StructuredData";

export const metadata = {
  verification: {
    google: "MGTNh3RLDusTlD2XXoud3mJmXTXN6typSTfEnOuxOXE",
  },
  metadataBase: new URL("https://ielts-master-5fzm.onrender.com"),
  title: {
    default: "IELTS Master � Free Online IELTS Practice Tests with AI Evaluation",
    template: "%s | IELTS Master",
  },
  description: "Take free online IELTS Academic & General practice tests for Speaking, Writing, Reading, and Listening. Instant Band 9 AI scoring and detailed feedback.",
  keywords: [
    "online free ielts",
    "free ielts practice test",
    "free ielts mock test",
    "ielts speaking practice ai",
    "ielts writing ai evaluation",
    "ielts reading test online",
    "ielts listening test online",
    "ielts preparation online free"
  ],
  authors: [{ name: "IELTS Master Team" }],
  creator: "IELTS Master",
  publisher: "IELTS Master",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ielts-master-5fzm.onrender.com",
    siteName: "IELTS Master",
    title: "IELTS Master � Free Online IELTS Practice Tests & AI Scoring",
    description: "Master the IELTS exam with realistic AI-graded Speaking & Writing tests, Reading & Listening practice.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Master � Free Online IELTS Practice Tests",
    description: "Realistic IELTS practice tests with instant AI band scoring.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <StructuredData />
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-EBVQCSVX20"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EBVQCSVX20');
          `}
        </Script>
      
        {/* Google AdSense */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1383528877741193"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased selection:bg-blue-500 selection:text-white">
        <SkipLink />
        <UserProvider>
          <ToastProvider>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
            <BackToTop />
            <CookieBanner />
            <WebVitals />
          </ToastProvider>
        </UserProvider>
      </body>
    </html>
  );
}
