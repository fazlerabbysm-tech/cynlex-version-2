import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import GlobalContactModal from "@/components/site/global-contact-modal";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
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
      <body
        className={`${plusJakartaSans.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased text-foreground font-sans selection:bg-[#CA7AFF] selection:text-[#04010A] bg-[#04010A]`}
      >
        {children}
        <GlobalContactModal />
        <Toaster />
      </body>
    </html>
  );
}
