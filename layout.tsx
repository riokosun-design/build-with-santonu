import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Santonu Safi | AI Website Builder for Australian Business",
  description: "I help Australian small businesses attract more customers with AI-powered websites. 70+ projects delivered by NEXTORA SPEACEZ AI GROUP. Live in 48 hours.",
  keywords: [
    "AI website builder Australia",
    "local business website Sydney",
    "small business website Melbourne",
    "website design Brisbane",
    "local SEO Australia",
    "Australian business website",
    "NEXTORA SPEACEZ AI GROUP",
  ],
  authors: [{ name: "Santonu Safi" }, { name: "NEXTORA SPEACEZ AI GROUP" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Santonu Safi | AI Website Builder for Australian Business",
    description: "I help Australian small businesses attract more customers with AI-powered websites. Powered by NEXTORA SPEACEZ AI GROUP.",
    url: "https://santonu.com.au",
    siteName: "Santonu Safi",
    type: "website",
    locale: "en_AU",
  },
  twitter: {
    card: "summary_large_image",
    title: "Santonu Safi | AI Website Builder for Australian Business",
    description: "I help Australian small businesses attract more customers with AI-powered websites. Powered by NEXTORA SPEACEZ AI GROUP.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
