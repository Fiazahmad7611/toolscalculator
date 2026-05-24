import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "TransCalc - Free Online Calculators",
    template: "%s | TransCalc",
  },
  description: "Free online calculators for everyone. BMI, loan, mortgage, scientific, currency converter, and 20+ more professional calculation tools.",
  keywords: ["free online calculator", "bmi calculator", "mortgage calculator", "loan calculator", "scientific calculator", "currency converter", "percentage calculator", "age calculator"],
  authors: [{ name: "TransCalc" }],
  creator: "TransCalc",
  publisher: "TransCalc",
  metadataBase: new URL("https://transcalc.vercel.app"),
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "TransCalc",
    title: "TransCalc - Free Online Calculators",
    description: "Free online calculators for everyone. BMI, loan, mortgage, scientific, currency converter, and more.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TransCalc - Free Online Calculators",
    description: "Free online calculators for everyone.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${poppins.variable} antialiased`}>
        <ThemeProvider>
          <Toaster position="top-right" toastOptions={{
            style: {
              borderRadius: "12px",
              background: "var(--card)",
              color: "var(--foreground)",
              border: "1px solid var(--border)",
            },
          }} />
          <Navbar />
          <main className="min-h-screen pt-16 md:pt-20">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
