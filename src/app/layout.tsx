import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { GoogleAnalytics } from "@next/third-parties/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Mohit | Premium Frontend Developer & React Expert",
  description: "Senior Frontend Developer specializing in high-performance React and Next.js applications. I build lightning-fast, scalable web solutions with premium UI/UX.",
  keywords: ["Frontend Developer India", "React Developer Freelancer", "Next.js Specialist", "Tailwind CSS Expert", "UI/UX Engineer", "Freelance Web Developer"],
  authors: [{ name: "Mohit" }],
  creator: "Mohit",
  publisher: "Mohit",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Mohit | Premium Frontend Developer",
    description: "I build high-performance React & Next.js applications that drive business value.",
    url: "https://mohit-dev.com",
    siteName: "Mohit Portfolio",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Mohit | Frontend Developer Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit | Frontend Developer",
    description: "React & Next.js Specialist building premium web experiences.",
    images: ["/og-image.png"],
    creator: "@mohit_dev",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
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
      suppressHydrationWarning
      className={`${inter.variable} ${outfit.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-foreground antialiased font-sans selection:bg-primary/30 selection:text-primary">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  );
}
