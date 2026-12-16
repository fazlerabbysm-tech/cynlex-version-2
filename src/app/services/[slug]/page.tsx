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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) return { title: "Service not found — Cynlex Digital" };
  return {
    title: `${service.name} — Cynlex Digital`,
    description: service.heroOutcome.slice(0, 160),
    openGraph: {
      title: `${service.name} — Cynlex Digital`,
      description: service.heroOutcome.slice(0, 160),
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
