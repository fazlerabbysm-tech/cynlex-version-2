import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import GlobalContactModal from "@/components/site/global-contact-modal";

const roboto = Roboto({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
});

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
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${roboto.variable} antialiased text-foreground font-sans selection:bg-[#2EC4B6] selection:text-[#0A1424]`}
        style={{
          "--font-mono": "'Courier New', monospace",
          background: "linear-gradient(135deg, #0A1424 0%, #152238 35%, #1F3047 70%, #0F0E47 100%)",
          backgroundAttachment: "fixed",
        } as React.CSSProperties}
      >
        {children}
        <GlobalContactModal />
        <Toaster />
      </body>
    </html>
  );
}
