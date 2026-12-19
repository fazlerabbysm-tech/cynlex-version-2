interface EmailRecipient {
  email: string;
  name?: string;
}

interface SendEmailOptions {
  subject: string;
  to?: EmailRecipient[];
  cc?: EmailRecipient[];
  replyTo?: EmailRecipient;
  htmlContent: string;
  textContent: string;
}

const TEAM_TO: EmailRecipient[] = [
  { email: "cynlexdigital@gmail.com", name: "Cynlex Digital" },
];

const TEAM_CC: EmailRecipient[] = [
  { email: "rightnajmulislam@gmail.com", name: "Najmul Islam" },
  { email: "fazlerabbysm@gmail.com", name: "Fazle Rabby" },
];

export async function sendCynlexEmail({
  subject,
  to,
  cc,
  replyTo,
  htmlContent,
  textContent,
}: SendEmailOptions): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail = process.env.BREVO_SENDER_EMAIL?.trim() || "info@cynlex.com";

  if (!apiKey || apiKey === "YOUR_BREVO_API_KEY" || apiKey === "your-brevo-api-key") {
    console.warn("[Cynlex Email] BREVO_API_KEY not configured — skipping email delivery.");
    return { sent: false, reason: "BREVO_API_KEY not configured" };
  }

  const isTeamNotification = !to;
  const resolvedTo = to ?? TEAM_TO;
  const resolvedCc = cc ?? (isTeamNotification ? TEAM_CC : undefined);

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: "Cynlex Digital", email: senderEmail },
        to: resolvedTo,
        ...(resolvedCc && resolvedCc.length > 0 ? { cc: resolvedCc } : {}),
        ...(replyTo ? { replyTo } : {}),
        subject,
        htmlContent,
        textContent,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Cynlex Email] Brevo API error:", res.status, errText);
      return { sent: false, reason: `Brevo ${res.status}: ${errText}` };
    }

    return { sent: true };
  } catch (err) {
    console.error("[Cynlex Email] Network error:", err);
    return { sent: false, reason: "Network error" };
  }
}

export async function sendClientConfirmationEmail({
  toEmail,
  toName,
  type,
  subjectLabel,
}: {
  toEmail: string;
  toName: string;
  type: "contact" | "packages" | "careers" | "referral";
  subjectLabel: string;
}): Promise<{ sent: boolean; reason?: string }> {
  const replyEmail = process.env.BREVO_SENDER_EMAIL?.trim() || "info@cynlex.com";

  const headingByType = {
    contact: "We've Received Your Inquiry",
    packages: "Package Quote Request Received",
    careers: "Application Received — Thank You",
    referral: "Welcome to Cynlex Refer & Earn",
  }[type];

  const introByType = {
    contact: `Thank you for reaching out to Cynlex Digital regarding <strong>${escapeHtml(subjectLabel)}</strong>. Our strategy team has received your message and will contact you <strong>within 24 hours</strong>.`,
    packages: `Thank you for requesting a custom quote for <strong>${escapeHtml(subjectLabel)}</strong>. Our team is reviewing your business goals and will contact you <strong>within 24 hours</strong>.`,
    careers: `Thank you for applying for the <strong>${escapeHtml(subjectLabel)}</strong> role at Cynlex Digital. Our hiring team has received your CV and will review it and get back to you <strong>within 24 hours</strong>.`,
    referral: `Thank you for joining the <strong>Cynlex Digital Refer &amp; Earn Program</strong>. Our team will reach out to you <strong>within 24 hours</strong> to get you set up.`,
  }[type];

  const htmlContent = `
    <div style="font-family: 'Space Grotesk', 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #04010A; color: #ffffff; padding: 36px 32px; border-radius: 16px; border: 1px solid #3c1e66;">
      <div style="border-bottom: 1px solid rgba(202, 122, 255, 0.28); padding-bottom: 20px; margin-bottom: 24px; display: flex; align-items: center; justify-content: space-between;">
        <div>
          <p style="margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: #ffffff;">
            Cynlex <span style="color: #CA7AFF;">Digital</span>
          </p>
          <p style="margin: 4px 0 0 0; font-size: 11px; letter-spacing: 0.18em; text-transform: uppercase; color: #a78bfa;">
            Bangladesh's Premier Digital Growth Agency
          </p>
        </div>
      </div>

      <h1 style="margin: 0 0 14px 0; font-size: 24px; font-weight: 700; color: #FFE3FF; line-height: 1.25;">
        ${headingByType}
      </h1>

      <p style="margin: 0 0 14px 0; font-size: 15px; line-height: 1.7; color: #e5e5e5;">
        Hi ${escapeHtml(toName)},
      </p>

      <p style="margin: 0 0 22px 0; font-size: 15px; line-height: 1.7; color: #d4d4d8;">
        ${introByType}
      </p>

      <div style="padding: 18px 20px; background: #0D031E; border-radius: 12px; border-left: 3px solid #CA7AFF; margin-bottom: 24px;">
        <p style="margin: 0 0 6px 0; font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #CA7AFF;">
          Need an Immediate Response?
        </p>
        <p style="margin: 0; font-size: 14px; color: #e5e5e5; line-height: 1.6;">
          Message us anytime on WhatsApp at <a href="https://wa.me/8801792112950" style="color: #CA7AFF; text-decoration: none; font-weight: 600;">+880 1792112950</a> or reply directly to this email.
        </p>
      </div>

      <div style="border-top: 1px solid rgba(202, 122, 255, 0.2); padding-top: 18px; font-size: 12px; color: #71717a; line-height: 1.6;">
        <strong style="color: #e5e5e5;">Cynlex Digital</strong><br />
        House 3, Road No. 5, F-Block, Mirpur-1, Dhaka 1216, Bangladesh<br />
        <a href="https://cynlex.com" style="color: #CA7AFF; text-decoration: none;">cynlex.com</a> &middot; <a href="mailto:${escapeHtml(replyEmail)}" style="color: #CA7AFF; text-decoration: none;">${escapeHtml(replyEmail)}</a>
      </div>
    </div>
  `;

  const textContent = `Hi ${toName},\n\nThank you for contacting Cynlex Digital regarding "${subjectLabel}".\nOur team has received your submission and will contact you within 24 hours.\n\nNeed an urgent response? WhatsApp us at +880 1792112950 or reply to ${replyEmail}.\n\n— Cynlex Digital\nhttps://cynlex.com`;

  return sendCynlexEmail({
    to: [{ email: toEmail, name: toName }],
    replyTo: { email: replyEmail, name: "Cynlex Digital" },
    subject: `${headingByType} — Cynlex Digital`,
    htmlContent,
    textContent,
  });
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
