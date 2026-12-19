import LegalPageLayout from "@/components/site/legal-page-layout";

export const metadata = {
  title: "Privacy Policy — Cynlex Digital",
  description:
    "How Cynlex Digital collects, uses, and protects information submitted through our website, strategy forms, and career applications.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy"
      title="Privacy"
      highlight="Policy"
      updatedAt="December 2026"
      intro="Your trust matters to us. This Privacy Policy explains how Cynlex Digital collects, processes, and safeguards information you share with us."
      sections={[
        {
          title: "Information We Collect",
          paragraphs: [
            "When you submit an inquiry, request a package quote, register for our Refer & Earn program, or apply for a role at Cynlex Digital, we collect the details you voluntarily provide.",
          ],
          bullets: [
            "Contact details such as your full name, email address, and phone or WhatsApp number.",
            "Business and project information including website URLs, service preferences, and budget notes.",
            "Career application materials including your uploaded CV/resume, cover letter, and portfolio links.",
          ],
        },
        {
          title: "How We Use Your Data",
          paragraphs: [
            "We use your information strictly to respond to your requests, prepare tailored proposals, send confirmation emails, and evaluate job applications.",
          ],
          bullets: [
            "Responding to project, package, and partnership inquiries within 24 hours.",
            "Sending transactional confirmation emails via Brevo regarding your submission.",
            "Reviewing candidate applications and contacting shortlisted applicants.",
          ],
        },
        {
          title: "Data Security & Retention",
          paragraphs: [
            "We never sell, rent, or trade your personal information to third-party brokers. Access to submitted leads and uploaded CVs is restricted to authorized Cynlex Digital team members.",
            "You may request correction or deletion of your submitted data at any time by emailing info@cynlex.com.",
          ],
        },
        {
          title: "Contact Regarding Privacy",
          paragraphs: [
            "If you have any questions about this Privacy Policy or how your data is handled, reach out to us at info@cynlex.com or +880 1792112950 (House 3, Road No. 5, F-Block, Mirpur-1, Dhaka 1216, Bangladesh).",
          ],
        },
      ]}
    />
  );
}
