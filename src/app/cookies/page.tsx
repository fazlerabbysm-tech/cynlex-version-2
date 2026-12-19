import LegalPageLayout from "@/components/site/legal-page-layout";

export const metadata = {
  title: "Cookie Policy — Cynlex Digital",
  description:
    "Details on how Cynlex Digital uses essential cookies and how you can manage cookie preferences in your browser.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <LegalPageLayout
      eyebrow="Browser Preferences"
      title="Cookie"
      highlight="Policy"
      updatedAt="December 2026"
      intro="This Cookie Policy explains what cookies are, which cookies Cynlex Digital uses, and how you can control them."
      sections={[
        {
          title: "What Are Cookies?",
          paragraphs: [
            "Cookies are small text files stored on your browser when you visit a website. They help keep sessions secure, remember preferences, and ensure interactive pages work reliably.",
          ],
        },
        {
          title: "Types of Cookies We Use",
          paragraphs: [
            "Cynlex Digital keeps cookie usage minimal and focused on core site functionality and security:",
          ],
          bullets: [
            "Essential & Security Cookies: Used for form protection, routing stability, and authenticated admin sessions.",
            "Preference & Performance: Lightweight browser storage used to remember UI state and deliver fast page transitions.",
          ],
        },
        {
          title: "Managing Cookies in Your Browser",
          paragraphs: [
            "You can clear or block cookies anytime through your browser settings (Chrome, Safari, Firefox, Edge). Disabling essential cookies may affect authenticated admin features, while public browsing remains accessible.",
          ],
        },
      ]}
    />
  );
}
