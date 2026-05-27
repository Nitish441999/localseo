import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "LocalRank - Local SEO Tools for Small Businesses",
    template: "%s | LocalRank",
  },
  description:
    "Boost your local search rankings with AI-powered SEO tools. Manage Google Business Profile, track local rankings, monitor reviews, and dominate your local market.",
  keywords: [
    "local SEO",
    "local SEO tools",
    "Google Business Profile management",
    "local search ranking",
    "rank tracker",
    "review management",
    "citation builder",
    "local keyword research",
    "near me SEO",
    "small business SEO",
    "local map pack",
    "GBP optimization",
  ],
  authors: [{ name: "LocalRank" }],
  category: "SEO Software",
  metadataBase: new URL("https://yourdomain.com"), // 🔁 apna domain yahan daalo
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "LocalRank - Local SEO Tools for Small Businesses",
    description:
      "Rank higher in local search. Manage your Google Business Profile, track rankings, and grow your local visibility with AI-powered SEO tools.",
    type: "website",
    url: "https://yourdomain.com", // 🔁 apna domain yahan daalo
    siteName: "LocalRank",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png", // 🔁 apni OG image yahan daalo (1200x630px)
        width: 1200,
        height: 630,
        alt: "LocalRank - Local SEO Tools Dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LocalRank - Local SEO Tools for Small Businesses",
    description:
      "Rank higher in local search with AI-powered SEO tools. Google Business Profile, rank tracking, review management & more.",
    images: ["/og-image.png"], // 🔁 same OG image
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#6e4ef2" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster />
          {process.env.NODE_ENV === "production" && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  );
}
