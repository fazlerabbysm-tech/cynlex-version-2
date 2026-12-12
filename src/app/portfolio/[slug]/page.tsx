import { redirect } from "next/navigation";
import { portfolioDetails, getProjectCaseStudyUrl } from "@/data/portfolio";

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioDetails.map((p) => ({ slug: p.slug }));
}

export default async function PortfolioRedirectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioDetails.find((p) => p.slug === slug);
  if (project) {
    const caseStudyUrl = getProjectCaseStudyUrl(project);
    if (caseStudyUrl) {
      redirect(caseStudyUrl);
    }
  }
  redirect("/portfolio");
}
