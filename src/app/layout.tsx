import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import GlobalContactModal from "@/components/site/global-contact-modal";
import SmoothScroll from "@/components/site/smooth-scroll";

export const metadata: Metadata = {
  title: "Cynlex Digital — Bangladesh's Premier Digital Marketing Agency",
  description:
    "Cynlex Digital helps Bangladeshi businesses grow online with Website Development, Meta Ads, Google Ads, and SEO. Free business growth consultation available.",
  keywords: [
    "digital marketing agency Bangladesh",
    "web development Dhaka",
    "Meta Ads Bangladesh",
    "Google Ads Dhaka",
    "SEO Bangladesh",
    "Cynlex",
    "free strategy consultation",
    "business growth consultation",
  ],
  authors: [{ name: "Cynlex Digital" }],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Cynlex Digital — Bangladesh's Premier Digital Marketing Agency",
    description:
      "Website Development, Meta Ads, Google Ads, SEO. Free business growth consultation.",
    siteName: "Cynlex Digital",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap"
        />
      </head>
      <body
        className="antialiased text-foreground font-sans selection:bg-[#CA7AFF] selection:text-[#04010A] bg-[#04010A]"
      >
        <SmoothScroll />
        {children}
        <GlobalContactModal />
        <Toaster />
      </body>
    </html>
  );
}
