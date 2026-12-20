interface EmailRecipient {
  email: string;
  name?: string;
}

interface EmailAttachment {
  name: string;
  content: string;
}

interface SendEmailOptions {
  subject: string;
  to?: EmailRecipient[];
  cc?: EmailRecipient[];
  replyTo?: EmailRecipient;
  htmlContent: string;
  textContent: string;
  attachments?: EmailAttachment[];
}

const TEAM_TO: EmailRecipient[] = [
  { email: "cynlexdigital@gmail.com", name: "Cynlex Digital" },
];

const TEAM_CC: EmailRecipient[] = [
  { email: "rightnajmulislam@gmail.com", name: "Najmul Islam" },
  { email: "fazlerabbysm@gmail.com", name: "Fazle Rabby" },
];

const LOGO_URL = "https://cynlex.com/cynlex-logo.png";

export async function sendCynlexEmail({
  subject,
  to,
  cc,
  replyTo,
  htmlContent,
  textContent,
  attachments,
}: SendEmailOptions): Promise<{ sent: boolean; provider?: "resend" | "brevo"; reason?: string }> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const brevoKey = process.env.BREVO_API_KEY?.trim();
  const senderEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    process.env.BREVO_SENDER_EMAIL?.trim() ||
    "info@cynlex.com";

  const isTeamNotification = !to;
  const resolvedTo = to ?? TEAM_TO;
  const resolvedCc = cc ?? (isTeamNotification ? TEAM_CC : undefined);

  let resendFailureReason: string | undefined;

  // 1. Primary Provider: Resend
  if (resendKey && resendKey !== "your-resend-api-key") {
    const fromHeader = senderEmail.includes("<")
      ? senderEmail
      : `Cynlex Digital <${senderEmail}>`;

    const postToResend = async (withAttachments: boolean) => {
      return fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromHeader,
          to: resolvedTo.map((r) => r.email),
          ...(resolvedCc && resolvedCc.length > 0
            ? { cc: resolvedCc.map((r) => r.email) }
            : {}),
          ...(replyTo ? { reply_to: replyTo.email } : {}),
          subject,
          html: htmlContent,
          text: textContent,
          ...(withAttachments && attachments && attachments.length > 0
            ? {
                attachments: attachments.map((a) => ({
                  filename: a.name,
                  content: a.content,
                })),
              }
            : {}),
        }),
      });
    };

    try {
      let res = await postToResend(true);

      if (!res.ok && attachments && attachments.length > 0) {
        const firstErr = await res.text();
        console.warn(
          "[Cynlex Email] Resend rejected attachment, retrying without attachment:",
          res.status,
          firstErr
        );
        res = await postToResend(false);
      }

      if (res.ok) {
        return { sent: true, provider: "resend" };
      }

      const errText = await res.text();
      resendFailureReason = `Resend ${res.status}: ${errText}`;
      console.warn(
        "[Cynlex Email] Resend API error, falling back to Brevo:",
        resendFailureReason
      );
    } catch (err) {
      resendFailureReason = err instanceof Error ? err.message : "Resend network error";
      console.warn("[Cynlex Email] Resend network error, falling back to Brevo:", err);
    }
  }

  // 2. Fallback Provider: Brevo
  if (!brevoKey || brevoKey === "YOUR_BREVO_API_KEY" || brevoKey === "your-brevo-api-key") {
    const reason = resendFailureReason || "Neither RESEND_API_KEY nor BREVO_API_KEY is configured";
    console.warn("[Cynlex Email] Skipping email delivery:", reason);
    return { sent: false, reason };
  }

  const postToBrevo = async (withAttachments: boolean) => {
    return fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        "api-key": brevoKey,
      },
      body: JSON.stringify({
        sender: { name: "Cynlex Digital", email: senderEmail },
        to: resolvedTo,
        ...(resolvedCc && resolvedCc.length > 0 ? { cc: resolvedCc } : {}),
        ...(replyTo ? { replyTo } : {}),
        subject,
        htmlContent,
        textContent,
        ...(withAttachments && attachments && attachments.length > 0
          ? { attachment: attachments }
          : {}),
      }),
    });
  };

  try {
    let res = await postToBrevo(true);

    if (!res.ok && attachments && attachments.length > 0) {
      const firstErr = await res.text();
      console.warn(
        "[Cynlex Email] Brevo rejected attachment, retrying without attachment:",
        res.status,
        firstErr
      );
      res = await postToBrevo(false);
    }

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Cynlex Email] Brevo API error:", res.status, errText);
      return {
        sent: false,
        provider: "brevo",
        reason: resendFailureReason
          ? `${resendFailureReason} | Brevo ${res.status}: ${errText}`
          : `Brevo ${res.status}: ${errText}`,
      };
    }

    return { sent: true, provider: "brevo" };
  } catch (err) {
    console.error("[Cynlex Email] Brevo network error:", err);
    return {
      sent: false,
      provider: "brevo",
      reason: resendFailureReason ? `${resendFailureReason} | Brevo network error` : "Network error",
    };
  }
}

export interface AdminEmailField {
  label: string;
  value: string;
  href?: string;
  highlight?: boolean;
}

export function buildAdminEmailHtml({
  badge,
  title,
  fields,
  detailsLabel = "Message / Details",
  detailsText,
  replyEmail,
  replyName,
  source,
  recordId,
}: {
  badge: string;
  title: string;
  fields: AdminEmailField[];
  detailsLabel?: string;
  detailsText?: string;
  replyEmail: string;
  replyName: string;
  source: string;
  recordId: string;
}): string {
  const rowsHtml = fields
    .map((f) => {
      const valHtml = f.href
        ? `<a href="${escapeHtml(f.href)}" style="color: #CA7AFF; text-decoration: none; font-weight: 500;">${escapeHtml(f.value)}</a>`
        : `<span style="color: ${f.highlight ? "#FFE3FF" : "#FFFFFF"}; font-weight: ${f.highlight ? "700" : "500"};">${escapeHtml(f.value)}</span>`;

      return `
        <tr>
          <td style="padding: 10px 0; width: 135px; vertical-align: top; font-size: 11px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase; color: #9D86C4; border-bottom: 1px solid rgba(202, 122, 255, 0.12);">
            ${escapeHtml(f.label)}
          </td>
          <td style="padding: 10px 0; vertical-align: top; font-size: 14px; line-height: 1.5; border-bottom: 1px solid rgba(202, 122, 255, 0.12);">
            ${valHtml}
          </td>
        </tr>
      `;
    })
    .join("");

  const detailsBlock = detailsText
    ? `
      <div style="margin-top: 20px; padding: 18px 20px; background: #100422; border-radius: 12px; border: 1px solid rgba(202, 122, 255, 0.22); border-left: 3px solid #CA7AFF;">
        <p style="margin: 0 0 8px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #CA7AFF;">
          ${escapeHtml(detailsLabel)}
        </p>
        <p style="margin: 0; font-size: 14px; line-height: 1.65; color: #EAE2F8; white-space: pre-wrap;">${escapeHtml(detailsText)}</p>
      </div>
    `
    : "";

  return `
    <div style="margin: 0; padding: 28px 16px; background-color: #04010A; font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #FFFFFF;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 620px; margin: 0 auto; background-color: #090216; border: 1px solid rgba(202, 122, 255, 0.32); border-radius: 18px; overflow: hidden;">
        <tr>
          <td style="height: 3px; background: linear-gradient(90deg, #7D53C3 0%, #CA7AFF 50%, #DB84F9 100%); font-size: 0; line-height: 0;">&nbsp;</td>
        </tr>
        <tr>
          <td style="padding: 28px 30px 20px 30px; border-bottom: 1px solid rgba(202, 122, 255, 0.18);">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td style="vertical-align: middle;">
                  <img src="${LOGO_URL}" alt="Cynlex Digital" height="30" style="height: 30px; width: auto; display: block;" />
                </td>
                <td style="text-align: right; vertical-align: middle;">
                  <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; background-color: rgba(168, 85, 247, 0.16); border: 1px solid rgba(202, 122, 255, 0.4); font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #FFE3FF;">
                    ${escapeHtml(badge)}
                  </span>
                </td>
              </tr>
            </table>
            <h1 style="margin: 18px 0 0 0; font-size: 22px; font-weight: 700; color: #FFFCFF; letter-spacing: -0.02em;">
              ${escapeHtml(title)}
            </h1>
          </td>
        </tr>
        <tr>
          <td style="padding: 22px 30px 28px 30px;">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              ${rowsHtml}
            </table>
            ${detailsBlock}
            <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top: 24px;">
              <tr>
                <td style="padding-right: 10px;">
                  <a href="mailto:${escapeHtml(replyEmail)}" style="display: inline-block; padding: 11px 20px; border-radius: 999px; background-color: #A855F7; color: #FFFFFF; font-size: 12px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none;">
                    Reply to ${escapeHtml(replyName)}
                  </a>
                </td>
                <td>
                  <a href="https://cynlex.com/cynlex-hq-9x4k7m" style="display: inline-block; padding: 10px 18px; border-radius: 999px; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.45); color: #FFE3FF; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; text-decoration: none;">
                    Open Admin Dashboard
                  </a>
                </td>
              </tr>
            </table>
            <p style="margin: 22px 0 0 0; padding-top: 16px; border-top: 1px solid rgba(202, 122, 255, 0.14); font-size: 11px; color: #8A7AA8;">
              Source: ${escapeHtml(source)} &middot; Lead ID: ${escapeHtml(recordId)}
            </p>
          </td>
        </tr>
      </table>
    </div>
  `;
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
  const safeName = toName.trim() || "there";

  const copyByType = {
    contact: {
      badge: "Inquiry Received",
      subject: "Thank You for Contacting Cynlex Digital",
      heading: "Thank You for Reaching Out!",
      intro: `Thank you for contacting <strong>Cynlex Digital</strong> regarding <strong>${escapeHtml(subjectLabel)}</strong>. We have received your message, and a member of our team will review your details and contact you <strong>within 24 hours</strong>.`,
      textIntro: `Thank you for contacting Cynlex Digital regarding "${subjectLabel}". We have received your message, and our team will contact you within 24 hours.`,
    },
    packages: {
      badge: "Package Inquiry",
      subject: "Package Request Received — Cynlex Digital",
      heading: "We've Received Your Package Request!",
      intro: `Thank you for your interest in our <strong>${escapeHtml(subjectLabel)}</strong>. We have received your package inquiry, and our growth team will reach out to you <strong>within 24 hours</strong> with a tailored plan and next steps.`,
      textIntro: `Thank you for your interest in "${subjectLabel}" at Cynlex Digital. We have received your package inquiry and will contact you within 24 hours.`,
    },
    careers: {
      badge: "Career Application",
      subject: "Application Received — Cynlex Digital Careers",
      heading: "Thank You for Applying!",
      intro: `Thank you for applying for the <strong>${escapeHtml(subjectLabel)}</strong> position at <strong>Cynlex Digital</strong>. We have received your application and CV, and our hiring team will review your profile and get in touch with you soon.`,
      textIntro: `Thank you for applying for the "${subjectLabel}" role at Cynlex Digital. We have received your application and CV, and our team will contact you if shortlisted.`,
    },
    referral: {
      badge: "Partnership Program",
      subject: "Welcome to the Cynlex Partnership Program",
      heading: "Thank You for Partnering With Us!",
      intro: `Welcome to the <strong>Cynlex Digital Refer &amp; Earn Partnership Program</strong>! We have received your partner registration, and our partnership team will contact you <strong>within 24 hours</strong> to get you set up.`,
      textIntro: `Welcome to the Cynlex Digital Refer & Earn Partnership Program! We have received your partner registration and will contact you within 24 hours.`,
    },
  }[type];

  const htmlContent = `
    <div style="margin: 0; padding: 28px 16px; background-color: #04010A; font-family: 'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; color: #FFFFFF;">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; margin: 0 auto; background-color: #090216; border: 1px solid rgba(202, 122, 255, 0.34); border-radius: 18px; overflow: hidden;">
        <tr>
          <td style="height: 3px; background: linear-gradient(90deg, #7D53C3 0%, #CA7AFF 50%, #DB84F9 100%); font-size: 0; line-height: 0;">&nbsp;</td>
        </tr>
        <tr>
          <td style="padding: 28px 30px 22px 30px; border-bottom: 1px solid rgba(202, 122, 255, 0.18);">
            <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
              <tr>
                <td style="vertical-align: middle;">
                  <img src="${LOGO_URL}" alt="Cynlex Digital" height="30" style="height: 30px; width: auto; display: block;" />
                </td>
                <td style="text-align: right; vertical-align: middle;">
                  <span style="display: inline-block; padding: 5px 12px; border-radius: 999px; background-color: rgba(168, 85, 247, 0.16); border: 1px solid rgba(202, 122, 255, 0.4); font-size: 10px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #FFE3FF;">
                    ${escapeHtml(copyByType.badge)}
                  </span>
                </td>
              </tr>
            </table>
          </td>
        </tr>
        <tr>
          <td style="padding: 28px 30px;">
            <h1 style="margin: 0 0 14px 0; font-size: 24px; font-weight: 700; color: #FFE3FF; line-height: 1.25;">
              ${escapeHtml(copyByType.heading)}
            </h1>
            <p style="margin: 0 0 14px 0; font-size: 15px; line-height: 1.7; color: #F4EEFF;">
              Hi ${escapeHtml(safeName)},
            </p>
            <p style="margin: 0 0 24px 0; font-size: 15px; line-height: 1.7; color: #D8CEF0;">
              ${copyByType.intro}
            </p>
            <div style="padding: 18px 20px; background-color: #100422; border-radius: 12px; border: 1px solid rgba(202, 122, 255, 0.22); border-left: 3px solid #CA7AFF; margin-bottom: 24px;">
              <p style="margin: 0 0 6px 0; font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: #CA7AFF;">
                Need an Immediate Response?
              </p>
              <p style="margin: 0; font-size: 14px; color: #EAE2F8; line-height: 1.6;">
                Message us anytime on WhatsApp at <a href="https://wa.me/8801792112950" style="color: #CA7AFF; text-decoration: none; font-weight: 600;">+880 1792112950</a> or simply reply to this email.
              </p>
            </div>
            <div style="border-top: 1px solid rgba(202, 122, 255, 0.22); padding-top: 22px;">
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom: 14px;">
                <tr>
                  <td style="vertical-align: middle; padding-right: 12px;">
                    <a href="https://cynlex.com" style="text-decoration: none;">
                      <img src="https://cynlex.com/images/email/cynlex-icon.png?v=2" alt="Cynlex Digital" width="28" height="28" style="width: 28px; height: 28px; border-radius: 7px; display: block; border: 0;" />
                    </a>
                  </td>
                  <td style="vertical-align: middle; padding-right: 12px;">
                    <span style="display: inline-block; width: 1px; height: 18px; background-color: rgba(202, 122, 255, 0.35);">&nbsp;</span>
                  </td>
                  <td style="vertical-align: middle; font-size: 16px; line-height: 1.2; color: #FFFCFF;">
                    <a href="https://cynlex.com" style="color: #FFFCFF; text-decoration: none;">
                      <strong style="font-weight: 700;">Cynlex</strong> <span style="font-weight: 400; color: #D8CEF0;">Digital</span>
                    </a>
                  </td>
                </tr>
              </table>
              <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.4;">
                <a href="tel:+8801792112950" style="color: #CA7AFF; font-weight: 700; text-decoration: none;">+880 1792-112950</a>
              </p>
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right: 10px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="38" height="38" style="width: 38px; height: 38px; border-radius: 50%; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.42);">
                      <tr>
                        <td align="center" valign="middle" style="width: 38px; height: 38px; text-align: center; vertical-align: middle; line-height: 0; font-size: 0;">
                          <a href="https://www.instagram.com/cynlexdigital/" aria-label="Instagram" style="display: block; text-decoration: none; line-height: 0;">
                            <img src="https://cynlex.com/images/email/instagram.png" alt="Instagram" width="18" height="18" style="width: 18px; height: 18px; display: block; margin: 0 auto; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td style="padding-right: 10px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="38" height="38" style="width: 38px; height: 38px; border-radius: 50%; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.42);">
                      <tr>
                        <td align="center" valign="middle" style="width: 38px; height: 38px; text-align: center; vertical-align: middle; line-height: 0; font-size: 0;">
                          <a href="https://www.linkedin.com/in/cynlexdigital/" aria-label="LinkedIn" style="display: block; text-decoration: none; line-height: 0;">
                            <img src="https://cynlex.com/images/email/linkedin.png" alt="LinkedIn" width="18" height="18" style="width: 18px; height: 18px; display: block; margin: 0 auto; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td style="padding-right: 10px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="38" height="38" style="width: 38px; height: 38px; border-radius: 50%; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.42);">
                      <tr>
                        <td align="center" valign="middle" style="width: 38px; height: 38px; text-align: center; vertical-align: middle; line-height: 0; font-size: 0;">
                          <a href="https://www.youtube.com/@cynlexdigital" aria-label="YouTube" style="display: block; text-decoration: none; line-height: 0;">
                            <img src="https://cynlex.com/images/email/youtube.png" alt="YouTube" width="18" height="18" style="width: 18px; height: 18px; display: block; margin: 0 auto; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td style="padding-right: 10px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="38" height="38" style="width: 38px; height: 38px; border-radius: 50%; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.42);">
                      <tr>
                        <td align="center" valign="middle" style="width: 38px; height: 38px; text-align: center; vertical-align: middle; line-height: 0; font-size: 0;">
                          <a href="https://x.com/cynlexdigital/" aria-label="X" style="display: block; text-decoration: none; line-height: 0;">
                            <img src="https://cynlex.com/images/email/x.png" alt="X" width="18" height="18" style="width: 18px; height: 18px; display: block; margin: 0 auto; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td>
                    <table role="presentation" cellpadding="0" cellspacing="0" width="38" height="38" style="width: 38px; height: 38px; border-radius: 50%; background-color: #170034; border: 1px solid rgba(202, 122, 255, 0.42);">
                      <tr>
                        <td align="center" valign="middle" style="width: 38px; height: 38px; text-align: center; vertical-align: middle; line-height: 0; font-size: 0;">
                          <a href="https://wa.me/8801792112950" aria-label="WhatsApp" style="display: block; text-decoration: none; line-height: 0;">
                            <img src="https://cynlex.com/images/email/whatsapp.png" alt="WhatsApp" width="18" height="18" style="width: 18px; height: 18px; display: block; margin: 0 auto; border: 0;" />
                          </a>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </div>
          </td>
        </tr>
      </table>
    </div>
  `;

  const textContent = `Hi ${safeName},\n\n${copyByType.textIntro}\n\nNeed an immediate response? Message us on WhatsApp at +880 1792112950 or reply to ${replyEmail}.\n\n— Cynlex Digital\nhttps://cynlex.com`;

  return sendCynlexEmail({
    to: [{ email: toEmail.trim(), name: safeName }],
    replyTo: { email: replyEmail, name: "Cynlex Digital" },
    subject: copyByType.subject,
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
