import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-context";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Yash Gupta - Full-Stack & iOS Developer",
  description: "Product focused engineering student skilled in React.js, Node.js, and Swift. Building scalable apps with UI/UX-driven development and Agile methodologies.",
  keywords: ["Yash Gupta", "Full-Stack Developer", "iOS Developer", "React", "Swift", "Node.js", "Portfolio"],
  authors: [{ name: "Yash Gupta" }],
  creator: "Yash Gupta",
  openGraph: {
    title: "Yash Gupta - Full-Stack & iOS Developer",
    description: "Product focused engineering student skilled in React.js, Node.js, and Swift. Building scalable apps with UI/UX-driven development.",
    url: "https://yashgupta.dev",
    siteName: "Yash Gupta Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yash Gupta - Full-Stack & iOS Developer",
    description: "Product focused engineering student skilled in React.js, Node.js, and Swift. Building scalable apps with UI/UX-driven development.",
  },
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased bg-white dark:bg-gray-950 text-gray-900 dark:text-white`}>
        <ThemeProvider>
          <Navigation />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

