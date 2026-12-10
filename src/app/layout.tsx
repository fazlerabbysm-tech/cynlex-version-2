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
  title: "Cynlex Version 2 — Bangladesh's Premier Digital Marketing Agency",
  description:
    "Cynlex Version 2 helps Bangladeshi businesses grow online with Website Development, Meta Ads, Google Ads, and SEO. Free business growth consultation available.",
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
  authors: [{ name: "Cynlex Version 2" }],
  openGraph: {
    title: "Cynlex Version 2 — Bangladesh's Premier Digital Marketing Agency",
    description:
      "Website Development, Meta Ads, Google Ads, SEO. Free business growth consultation.",
    siteName: "Cynlex Version 2",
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
        className={`${roboto.variable} antialiased text-foreground font-sans selection:bg-[#C71F42] selection:text-white`}
        style={{
          "--font-mono": "'Courier New', monospace",
          background: "linear-gradient(120deg, #060000 0%, #2F000A 35%, #9A0E28 70%, #C71F42 100%)",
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
