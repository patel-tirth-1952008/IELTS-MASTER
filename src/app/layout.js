'use client';
import './globals.css';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Suspense } from 'react';
import NavigationLoader from '@/components/NavigationLoader';
import { UserProvider } from '@/components/UserProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="google-site-verification" content="MGTNh3RLDusTlD2XXoud3mJmXTXN6typSTfEnOuxOXE" />
        <meta name="google-adsense-account" content="ca-pub-1383528877741193" />
        {/* Google AdSense Primary Script */}
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1383528877741193"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EBVQCSVX20"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EBVQCSVX20');
          `}
        </Script>
      </head>
      <body className={inter.className}>
        <UserProvider>
          <Suspense fallback={null}>
            <NavigationLoader />
          </Suspense>
          <div className="flex min-h-screen flex-col bg-[#FCF9F2]">
            <Navbar />
            <div className="page-transition-fade flex-1">
              {children}
            </div>
            <Footer />
          </div>
        </UserProvider>
      </body>
    </html>
  );
}