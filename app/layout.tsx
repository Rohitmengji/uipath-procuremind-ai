import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UiPath ProcureMind AI | Enterprise Procurement Orchestration",
    template: "%s | ProcureMind AI",
  },
  description:
    "AI-powered enterprise procurement orchestration platform combining intelligent agents, BPMN workflow automation, and human-in-the-loop approvals using UiPath orchestration principles.",
  keywords: [
    "procurement automation",
    "AI agents",
    "BPMN workflow",
    "UiPath",
    "enterprise orchestration",
    "procurement AI",
  ],
  authors: [{ name: "UiPath ProcureMind AI Team" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "UiPath ProcureMind AI",
    title: "UiPath ProcureMind AI — Enterprise Procurement Orchestration",
    description:
      "Transform procurement with AI agents, BPMN workflows, and intelligent automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "UiPath ProcureMind AI",
    description:
      "AI-powered enterprise procurement orchestration platform.",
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#FA4616" />
      </head>
      <body className="min-h-full antialiased">
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
