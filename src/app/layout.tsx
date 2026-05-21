import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { generateOrganizationSchema } from "@/lib/schemas/organization";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medstatshub.com"),
  title: {
    default: "MedStats Hub | Professional Medical Billing Services",
    template: "%s | MedStats Hub",
  },
  description:
    "MedStats Hub LLC provides expert medical billing, coding, and revenue cycle management services. 96%+ clean claim rate, 40+ specialties served. Schedule your free consultation today.",
  keywords: [
    "medical billing services",
    "medical billing company",
    "revenue cycle management",
    "medical coding services",
    "denial management",
    "provider credentialing",
    "healthcare billing",
    "medical billing outsourcing",
  ],
  authors: [{ name: "MedStats Hub LLC" }],
  creator: "MedStats Hub LLC",
  publisher: "MedStats Hub LLC",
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://medstatshub.com",
    siteName: "MedStats Hub",
    title: "MedStats Hub | Professional Medical Billing Services",
    description:
      "Expert medical billing, coding, and revenue cycle management. 96%+ clean claim rate. Schedule your free consultation.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MedStats Hub - Professional Medical Billing Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MedStats Hub | Medical Billing Services",
    description:
      "Expert medical billing and revenue cycle management. 96%+ clean claim rate.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://medstatshub.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <JsonLd data={generateOrganizationSchema()} />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
