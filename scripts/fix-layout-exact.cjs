const fs = require('fs');

const userProviderCode = fs.readFileSync('src/components/UserProvider.js', 'utf8');
const isDefaultExport = userProviderCode.includes('export default');

console.log('UserProvider export style: ' + (isDefaultExport ? 'default' : 'named'));

const userProviderImport = isDefaultExport 
  ? 'import UserProvider from "@/components/UserProvider";'
  : 'import { UserProvider } from "@/components/UserProvider";';

const cleanLayout = `import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
${userProviderImport}
import { ToastProvider } from "@/components/Toast";
import BackToTop from "@/components/BackToTop";
import { WebVitals } from "@/components/WebVitals";

export const metadata = {
  metadataBase: new URL("https://ieltsmaster.com"),
  title: {
    default: "IELTS Master — Complete IELTS Preparation Platform",
    template: "%s | IELTS Master"
  },
  description: "Master the IELTS exam with AI-powered scoring, full-length practice tests, real band score predictions, and interactive vocabulary/grammar modules.",
  keywords: ["IELTS", "IELTS practice", "IELTS writing score", "IELTS speaking test", "IELTS mock exam"],
  authors: [{ name: "IELTS Master Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ieltsmaster.com",
    siteName: "IELTS Master",
    title: "IELTS Master — Complete IELTS Preparation Platform",
    description: "Master the IELTS exam with AI-powered scoring and full-length practice tests.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "IELTS Master Platform" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Master — Complete IELTS Preparation Platform",
    description: "Master the IELTS exam with AI-powered scoring and full-length practice tests.",
    images: ["/og.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="bg-slate-950 text-slate-100 antialiased min-h-screen flex flex-col font-sans">
        <UserProvider>
          <ToastProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <BackToTop />
            <WebVitals />
          </ToastProvider>
        </UserProvider>
      </body>
    </html>
  );
}
`;

fs.writeFileSync('src/app/layout.js', cleanLayout, 'utf8');
console.log(' ✅ Written 100% exact src/app/layout.js with correct imports');
