import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Advocacia Erick Heraclio",
  description: "Creating the landing page for Advogacia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="scroll-smooth" lang="en">
      <head>
        <link rel="icon" href="/favicon/favicon.ico" />
      </head>

      <body
        className={${geistSans.variable} ${geistMono.variable} antialiased}
      >
        {children}

        {/* ✅ Google tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-388573301"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-388573301');
          `}
        </Script>

      </body>
    </html>
  );
}