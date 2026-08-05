import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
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
  metadataBase: new URL("https://zacharybruns.com"),

  title: {
    default: "Zachary Bruns",
    template: "%s | Zachary Bruns",
  },

  description:
    "Security Engineer specializing in Identity & Access Management, Cloud Infrastructure, Enterprise Security Operations, Automation, and Secure System Design.",

  applicationName: "Zachary Bruns Portfolio",

  authors: [
    {
      name: "Zachary Bruns",
    },
  ],

  creator: "Zachary Bruns",
  publisher: "Zachary Bruns",

  keywords: [
    "Security Engineer",
    "Identity and Access Management",
    "IAM",
    "Cloud Security",
    "AWS",
    "Cybersecurity",
    "DevSecOps",
    "Infrastructure",
    "Python",
    "Automation",
    "Portfolio",
  ],

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },

  manifest: "/site.webmanifest",

  openGraph: {
    type: "website",
    url: "https://zacharybruns.com",
    siteName: "Zachary Bruns",
    title: "Zachary Bruns",
    description:
      "Security Engineer • Identity • Cloud • Enterprise Security • Automation",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Zachary Bruns Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Zachary Bruns",
    description:
      "Security Engineer • Identity • Cloud • Enterprise Security",
    images: ["/og-image.png"],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}