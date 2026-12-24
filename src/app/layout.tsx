// import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "~/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CSFloat — CS2 Skin Marketplace",
  description:
    "Browse live CS2 skin listings, compare float values, and spot below-market deals in a dark CSFloat-style marketplace demo.",
  generator: "v0.app",
  icons: {
    icon: [{ url: "/csfloat-logo.png", type: "image/png" }],
    apple: "/csfloat-logo.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#0a0c11",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark bg-background ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="bg-background text-foreground min-h-screen font-sans antialiased">
        {children}
        {/* {process.env.NODE_ENV === "production" && <Analytics />} */}
        {process.env.NODE_ENV === "production"}
      </body>
    </html>
  );
}
