import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Masterminds Tech Hub - Launch Your Tech Career",
  description: "Masterminds Tech Hub is your premier destination for tech training, IT services, and freelancer workstations. Transform your career with our hands-on courses and professional services.",
  keywords: ["tech training", "IT courses", "CBT center", "freelancer workstation", "Masterminds Tech Hub", "Ilesa", "Osun State", "web development", "mobile app development", "cloud computing", "data analysis"],
  authors: [{ name: "Masterminds Tech Hub" }],
  openGraph: {
    title: "Masterminds Tech Hub - Launch Your Tech Career",
    description: "Transform your career with comprehensive tech training and professional IT services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masterminds Tech Hub - Launch Your Tech Career",
    description: "Transform your career with comprehensive tech training and professional IT services",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col`}
      >
        <Navigation />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
        <Toaster />
      </body>
    </html>
  );
}
