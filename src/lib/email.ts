interface SendEmailOptions {
  subject: string;
  replyTo?: { email: string; name?: string };
  htmlContent: string;
  textContent: string;
}

export async function sendCynlexEmail({
  subject,
  replyTo,
  htmlContent,
  textContent,
}: SendEmailOptions): Promise<{ sent: boolean; reason?: string }> {
  const apiKey = process.env.BREVO_API_KEY;
  const recipientEmail = process.env.CONTACT_EMAIL || "info@cynlex.com";
  const senderEmail = process.env.BREVO_SENDER_EMAIL || "info@cynlex.com";

  if (!apiKey) {
    console.warn("[Cynlex Email] BREVO_API_KEY not configured — skipping email delivery.");
    return { sent: false, reason: "BREVO_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": apiKey,
      },
      body: JSON.stringify({
        sender: { name: "Cynlex Digital", email: senderEmail },
        to: [{ email: recipientEmail, name: "Cynlex Digital Team" }],
        ...(replyTo ? { replyTo } : {}),
        subject,
        htmlContent,
        textContent,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("[Cynlex Email] Brevo API error:", res.status, errText);
      return { sent: false, reason: `Brevo ${res.status}` };
    }

    return { sent: true };
  } catch (err) {
    console.error("[Cynlex Email] Network error:", err);
    return { sent: false, reason: "Network error" };
  }
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
