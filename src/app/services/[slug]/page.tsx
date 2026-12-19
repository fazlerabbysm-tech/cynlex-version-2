import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { serviceDetails } from "@/data/services";
import ServiceDetailPage from "@/components/site/service-detail-page";
import WebDevelopmentPage from "@/components/site/web-development-page";
import MetaAdsPage from "@/components/site/meta-ads-page";
import GoogleAdsPage from "@/components/site/google-ads-page";
import SeoGeoPage from "@/components/site/seo-geo-page";
import PageShell from "@/components/site/page-shell";

export const dynamicParams = false;

// Pre-render all 4 service pages at build time
export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

const serviceMetaMap: Record<string, { title: string; description: string }> = {
  "web-development": {
    title: "Best Website Development Service in Bangladesh — Cynlex Digital",
    description:
      "Top-rated website development service in Bangladesh with proven conversion results. Custom WordPress, Shopify, Wix, Next.js & Laravel sites built to grow your business.",
  },
  "meta-ads": {
    title: "Best Meta Ads Service in Bangladesh — Cynlex Digital",
    description:
      "Proven Meta Ads service in Bangladesh for real sales. Top Facebook & Instagram campaigns, Pixel + CAPI setup, and Auto-Reply Bot automation at a flexible dollar rate.",
  },
  "google-ads": {
    title: "Top Google Ads Service in Bangladesh — Cynlex Digital",
    description:
      "Best Google Ads service in Bangladesh with proven ROI. High-intent Search, Performance Max & YouTube campaigns with GA4 tracking and a flexible dollar rate.",
  },
  seo: {
    title: "Best SEO & GEO Service in Bangladesh — Cynlex Digital",
    description:
      "Proven SEO & GEO service in Bangladesh. Top on-page, technical, Local Maps SEO, authority building & AI Search optimization for Google, ChatGPT & Perplexity.",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found — Cynlex Digital" };
  const customMeta = serviceMetaMap[slug];
  const title = customMeta?.title ?? `${service.name} Service in Bangladesh — Cynlex Digital`;
  const description = customMeta?.description ?? service.heroOutcome.slice(0, 160);
  return {
    title,
    description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "website",
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) notFound();
  return (
    <PageShell>
      {service.slug === "web-development" ? (
        <WebDevelopmentPage />
      ) : service.slug === "meta-ads" ? (
        <MetaAdsPage />
      ) : service.slug === "google-ads" ? (
        <GoogleAdsPage />
      ) : service.slug === "seo" ? (
        <SeoGeoPage />
      ) : (
        <ServiceDetailPage service={service} />
      )}
    </PageShell>
  );
}
