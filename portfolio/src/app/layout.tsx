import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export const metadata: Metadata = {
  title: "Alex Chen - Full Stack Developer",
  description: "Passionate full-stack developer crafting modern web experiences with cutting-edge technologies. Specializing in React, Next.js, Node.js, and cloud solutions.",
  keywords: ["full stack developer", "react", "next.js", "node.js", "typescript", "web development", "frontend", "backend", "software engineer"],
  authors: [{ name: "Alex Chen" }],
  creator: "Alex Chen",
  publisher: "Alex Chen",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://alexchen.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Alex Chen - Full Stack Developer",
    description: "Passionate full-stack developer crafting modern web experiences with cutting-edge technologies.",
    type: "website",
    locale: "en_US",
    url: "https://alexchen.dev",
    siteName: "Alex Chen Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alex Chen - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Chen - Full Stack Developer",
    description: "Passionate full-stack developer crafting modern web experiences with cutting-edge technologies.",
    images: ["/og-image.jpg"],
    creator: "@alexchen",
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
  verification: {
    google: "your-google-verification-code",
  },
  category: "technology",
  classification: "Portfolio",
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "apple-mobile-web-app-title": "Alex Chen",
    "application-name": "Alex Chen Portfolio",
    "msapplication-TileColor": "#667eea",
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
