import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import GlobalContactModal from "@/components/site/global-contact-modal";
import SmoothScroll from "@/components/site/smooth-scroll";

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL || "https://cynlex.com").trim()),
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
      { url: "/favicon.png?v=2", type: "image/png" },
    ],
    apple: [
      { url: "/favicon.png?v=2", type: "image/png" },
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
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/space-grotesk-latin.woff2"
          crossOrigin="anonymous"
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
