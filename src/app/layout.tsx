import type { Metadata } from "next";
import "./globals.css";
import { manrope, inter } from "@/styles/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { SEO_DEFAULTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default:  SEO_DEFAULTS.title,
    template: `%s | ${SEO_DEFAULTS.siteName}`,
  },
  description: SEO_DEFAULTS.description,
  metadataBase: new URL(SEO_DEFAULTS.url),
  openGraph: {
    type:        "website",
    locale:      "en_GB",
    url:         SEO_DEFAULTS.url,
    siteName:    SEO_DEFAULTS.siteName,
    title:       SEO_DEFAULTS.title,
    description: SEO_DEFAULTS.description,
    images: [
      {
        url:    SEO_DEFAULTS.ogImage,
        width:  1200,
        height: 630,
        alt:    SEO_DEFAULTS.siteName,
      },
    ],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SEO_DEFAULTS.url },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${manrope.variable} ${inter.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-white text-neutral-900 antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
