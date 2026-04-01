import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: {
    default: "KOEN | Premium Landworks & Outdoor Living",
    template: "%s | KOEN",
  },
  description:
    "KOEN delivers elite land clearing, site work, excavation, and luxury outdoor living construction across the Charlotte, NC region. Two divisions. One standard of excellence.",
  keywords: [
    "land clearing NC",
    "excavation Charlotte NC",
    "site work North Carolina",
    "paver patio Charlotte",
    "outdoor living Charlotte NC",
    "forestry mulching NC",
    "pool installation Charlotte",
    "KOEN Landworks",
    "KOEN Outdoor Living",
  ],
  openGraph: {
    type: "website",
    siteName: "KOEN",
    title: "KOEN | Premium Landworks & Outdoor Living",
    description:
      "Elite land clearing, site work, and luxury outdoor living construction. Charlotte, NC and surrounding areas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "KOEN | Premium Landworks & Outdoor Living",
    description: "Elite land clearing and luxury outdoor living construction in Charlotte, NC.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col" style={{ backgroundColor: "#0A0A0A", color: "#F8F8F6" }}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
