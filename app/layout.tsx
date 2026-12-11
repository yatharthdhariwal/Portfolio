import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioData.personal.seoTitle,
  description: portfolioData.personal.seoDescription,
  openGraph: {
    title: portfolioData.personal.seoTitle,
    description: portfolioData.personal.seoDescription,
    type: "website",
    locale: "en_US",
    siteName: portfolioData.personal.name,
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.personal.seoTitle,
    description: portfolioData.personal.seoDescription,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-black text-white flex flex-col selection:bg-[#D72600] selection:text-white">
        {children}
      </body>
    </html>
  );
}
