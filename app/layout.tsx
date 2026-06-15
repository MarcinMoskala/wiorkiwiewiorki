import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  defaultDescription,
  defaultKeywords,
  defaultOpenGraphImage,
  siteName,
  siteUrl,
} from "./seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteName,
  title: {
    default: `${siteName} | Wycinka drzew Warszawa`,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  keywords: defaultKeywords,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "tree services",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteName} | Wycinka drzew Warszawa`,
    description: defaultDescription,
    url: "/",
    siteName,
    locale: "pl_PL",
    type: "website",
    images: [defaultOpenGraphImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Wycinka drzew Warszawa`,
    description: defaultDescription,
    images: [defaultOpenGraphImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pl"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
