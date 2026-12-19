import LegalPageLayout from "@/components/site/legal-page-layout";

export const metadata = {
  title: "Imprint & Legal Notice — Cynlex Digital",
  description:
    "Official company details, leadership, registered address, and contact information for Cynlex Digital in Dhaka, Bangladesh.",
  alternates: {
    canonical: "/imprint",
  },
};

export default function ImprintPage() {
  return (
    <LegalPageLayout
      eyebrow="Company Information"
      title="Imprint &"
      highlight="Legal Notice"
      updatedAt="December 2026"
      intro="Official corporate identification, leadership, and contact information for Cynlex Digital."
      sections={[
        {
          title: "Business & Ownership",
          paragraphs: [
            "Cynlex Digital is a full-service digital marketing and web engineering agency operating out of Dhaka, Bangladesh.",
          ],
          bullets: [
            "Company Name: Cynlex Digital",
            "Founder: MD. Fazle Rabby",
            "Co-Founder & CEO: Najmul Hossain",
            "Managing Director: MD. Parvez Mosharof",
          ],
        },
        {
          title: "Office Address & Contact",
          paragraphs: [
            "For official correspondence, client support, or legal notices, please use the verified channels below:",
          ],
          bullets: [
            "Address: House 3, Road No. 5, F-Block, Mirpur-1, Dhaka 1216, Bangladesh",
            "Email: info@cynlex.com",
            "Phone / WhatsApp: +880 1792112950",
            "Website: https://cynlex.com",
          ],
        },
        {
          title: "Intellectual Property & Content",
          paragraphs: [
            "All original case studies, copy, visual assets, code architecture, and branding displayed on this website belong to Cynlex Digital or respective featured clients. Unauthorized reproduction or redistribution is prohibited.",
          ],
        },
      ]}
    />
  );
}
