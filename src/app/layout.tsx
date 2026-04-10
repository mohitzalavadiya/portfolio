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
  title: "Mohit | Frontend Developer & React Expert",
  description: "Senior Frontend Developer specializing in high-performance React and Next.js applications. Available for freelance web development and UI/UX engineering.",
  keywords: ["Frontend Developer India", "React Developer Freelancer", "Next.js Developer", "Web Developer", "UI/UX Engineer", "Freelance Developer"],
  authors: [{ name: "Mohit" }],
  openGraph: {
    title: "Mohit | Premium Frontend Developer",
    description: "I build high-performance React & Next.js applications that drive business value.",
    type: "website",
    locale: "en_IN",
    siteName: "Mohit Dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohit | Frontend Developer",
    description: "React & Next.js Specialist available for freelance opportunities.",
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
