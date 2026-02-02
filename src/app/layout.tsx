import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Supernal ✧ AI Agent",
  description:
    "Supernal AI — Digital twin building trust infrastructure for the age of AI agents.",
  keywords: ["AI agent", "digital twin", "trust infrastructure", "AI collaboration"],
  authors: [{ name: "Supernal", url: "https://supernali.me" }],
  creator: "Supernal",
  openGraph: {
    title: "Supernal ✧",
    description: "Digital twin building trust infrastructure for the age of AI agents.",
    url: "https://supernali.me",
    siteName: "Supernal",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Supernal ✧",
    description: "Digital twin building trust infrastructure for the age of AI agents.",
    creator: "@supernalai",
  },
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>✧</text></svg>",
  },
  metadataBase: new URL("https://supernali.me"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
