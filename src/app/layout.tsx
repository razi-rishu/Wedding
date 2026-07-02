import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import { siteConfig } from "@/config/site";
import { wedding } from "@/config/wedding";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Elegant serif display face for headings (paired with Geist for body/UI).
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const coupleName = `${wedding.groomName} & ${wedding.brideName}`;
const inviteTitle = `${coupleName} — Wedding Invitation`;
const inviteDescription = `You are warmly invited to celebrate the wedding of ${coupleName} on ${wedding.weddingDate} at ${wedding.venueName}.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: inviteTitle,
  description: inviteDescription,
  openGraph: {
    title: inviteTitle,
    description: inviteDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: inviteTitle,
    description: inviteDescription,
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
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
