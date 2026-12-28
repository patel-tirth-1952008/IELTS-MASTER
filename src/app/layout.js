import "./globals.css";
import { Atkinson_Hyperlegible } from "next/font/google";
import { Suspense } from "react";
import NavigationLoader from "@/components/NavigationLoader";
import { UserProvider } from "@/components/UserProvider";
import { ToastProvider } from "@/components/Toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import CookieConsent from "@/components/CookieConsent";
import GoogleTags from "@/components/GoogleTags";
import { SITE } from "@/lib/site";
import { ADSENSE_CLIENT } from "@/lib/ads";

// Drawn by the Braille Institute so similar letters stay easy to tell apart,
// which suits a site where people read for an hour at a time.
const font = Atkinson_Hyperlegible({ subsets: ["latin"], weight: ["400", "700"], display: "swap", variable: "--font-sans" });

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name}: ${SITE.tagline}`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name}: ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.locale,
    images: [SITE.ogImage],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION || "MGTNh3RLDusTlD2XXoud3mJmXTXN6typSTfEnOuxOXE" },
  other: { "google-adsense-account": ADSENSE_CLIENT },
};

export const viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#FCF9F2" }, { media: "(prefers-color-scheme: dark)", color: "#111317" }],
  width: "device-width",
  initialScale: 1,
};

// Runs before first paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("ielts_theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-card focus:px-4 focus:py-3 focus:font-bold focus:text-ink">
          Skip to content
        </a>
        <ToastProvider>
          <UserProvider>
            <Suspense fallback={null}><NavigationLoader /></Suspense>
            <Navbar />
            <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
            <Footer />
            <BackToTop />
            <CookieConsent />
            <GoogleTags />
          </UserProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
