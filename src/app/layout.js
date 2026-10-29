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
  title: {
    default: 'IELTS Master - Free Online IELTS Practice Tests & AI Band Score',
    template: '%s | IELTS Master',
  },
  description: 'Prepare for IELTS free: full reading, writing, listening and speaking practice with instant AI band scores, official mock tests, model answers, and vocabulary flashcards.',
  keywords: [
    'IELTS',
    'IELTS Master',
    'IELTS Online Practice',
    'Free IELTS Mock Test',
    'IELTS AI Scoring',
    'IELTS Speaking Practice',
    'IELTS Writing Evaluator',
    'IELTS Reading Test',
    'IELTS Listening Test',
    'IELTS Band Calculator'
  ],
  metadataBase: new URL('https://ielts-master-5fzm.onrender.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'IELTS Master - Free Online IELTS Practice Tests & AI Band Score',
    description: 'Prepare for IELTS free with instant AI band scores, full-length mock tests, and comprehensive module practice.',
    url: 'https://ielts-master-5fzm.onrender.com',
    siteName: 'IELTS Master',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
