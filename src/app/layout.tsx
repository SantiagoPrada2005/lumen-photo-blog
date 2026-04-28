import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { playfairDisplay } from "@/lib/fonts";
import { Shell } from "@/components/lumen/shell";
import { SkipToContent } from "@/components/lumen/skip-to-content";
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
  metadataBase: new URL("https://lumen.gallery"),
  title: {
    default: "LUMEN — Fine Art Photography",
    template: "%s — LUMEN",
  },
  description:
    "A sanctuary for the art of light. Curated photography, editorial stories, and the visionaries behind the lens.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "LUMEN",
    title: "LUMEN — Fine Art Photography",
    description:
      "A sanctuary for the art of light. Curated photography, editorial stories, and the visionaries behind the lens.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUMEN — Fine Art Photography",
    description: "A sanctuary for the art of light.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FDFBF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0D0D0D" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://picsum.photos" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">
        <SkipToContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "LUMEN",
              url: "https://lumen.gallery",
              description: "Fine Art Photography Gallery",
              email: "hello@lumen.gallery",
            }),
          }}
        />
        <Shell>{children}</Shell>
        {modal}
      </body>
    </html>
  );
}
