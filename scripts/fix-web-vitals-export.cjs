const fs = require('fs');
const path = require('path');

// 1. Make WebVitals export both named and default
const webVitalsPath = path.join(process.cwd(), 'src', 'components', 'WebVitals.js');
let webVitalsCode = fs.readFileSync(webVitalsPath, 'utf8');

if (!webVitalsCode.includes('export default')) {
  webVitalsCode += '\nexport default WebVitals;\n';
  fs.writeFileSync(webVitalsPath, webVitalsCode, 'utf8');
  console.log('✅ Added export default to src/components/WebVitals.js');
}

// 2. Clean layout.js with bulletproof imports
const layoutCode = `import "./globals.css";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://ieltsmaster.com"),
  title: {
    default: "IELTS Master — AI-Powered IELTS Preparation & Practice Tests",
    template: "%s | IELTS Master",
  },
  description: "Master the IELTS exam with realistic AI-graded Speaking & Writing tests, Reading & Listening practice, vocabulary, and grammar checks.",
  keywords: ["IELTS", "IELTS practice", "IELTS preparation", "IELTS speaking", "IELTS writing", "AI band score"],
  authors: [{ name: "IELTS Master Team" }],
  creator: "IELTS Master",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ieltsmaster.com",
    title: "IELTS Master — Complete IELTS Preparation",
    description: "Realistic IELTS practice tests with instant AI scoring.",
    siteName: "IELTS Master",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "IELTS Master" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Master",
    description: "Complete IELTS practice tests with AI evaluation.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <StructuredData />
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
`;

const layoutPath = path.join(process.cwd(), 'src', 'app', 'layout.js');
fs.writeFileSync(layoutPath, layoutCode.trim() + '\n', 'utf8');
console.log('✅ Cleanly updated src/app/layout.js');
