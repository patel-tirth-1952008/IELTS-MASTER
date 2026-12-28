import './globals.css';
import { Inter } from 'next/font/google';
import Script from 'next/script';
import { Suspense } from 'react';
import NavigationLoader from '@/components/NavigationLoader';
import { UserProvider } from '@/components/UserProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SkipLink from '@/components/SkipLink';
import BackToTop from '@/components/BackToTop';
import CookieConsent from '@/components/CookieConsent';
import { SITE } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: '/' },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.locale,
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.name} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    images: ['/og.jpg'],
  },
  verification: {
    google: 'MGTNh3RLDusTlD2XXoud3mJmXTXN6typSTfEnOuxOXE',
  },
  other: {
    'google-adsense-account': 'ca-pub-1383528877741193',
  },
};

export const viewport = {
  themeColor: SITE.themeColor,
  width: 'device-width',
  initialScale: 1,
};

// Runs before first paint so a saved dark-mode choice never flashes light.
const themeInitScript = `
(function(){try{
  var t = localStorage.getItem('ielts_theme');
  if (t === 'dark') document.documentElement.classList.add('dark');
}catch(e){}})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={inter.className}>
        <SkipLink />
        <UserProvider>
          <Suspense fallback={null}>
            <NavigationLoader />
          </Suspense>
          <div className="flex min-h-screen flex-col bg-[#FCF9F2] dark:bg-[#0f1115]">
            <Navbar />
            <div id="main-content" tabIndex={-1} className="page-transition-fade flex-1 outline-none">
              {children}
            </div>
            <Footer />
          </div>
          <BackToTop />
          <CookieConsent />
        </UserProvider>

        {/* Google AdSense */}
        <Script
          id="adsbygoogle-init"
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
            gtag('config', 'G-EBVQCSVX20', { anonymize_ip: true });
          `}
        </Script>
      </body>
    </html>
  );
}
