import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { sendCynlexEmail } from "@/lib/email";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const key = process.env.BREVO_API_KEY?.trim() || "";
  const sender = process.env.BREVO_SENDER_EMAIL?.trim() || "info@cynlex.com";

  const result = await sendCynlexEmail({
    subject: "[Cynlex Test] Brevo Email Delivery Check",
    htmlContent:
      "<p>This is a live test email from <strong>Cynlex Digital</strong> on Hostinger. Brevo API delivery is working!</p>",
    textContent:
      "This is a live test email from Cynlex Digital on Hostinger. Brevo API delivery is working!",
  });

  return NextResponse.json({
    success: result.sent,
    result,
    config: {
      hasApiKey: Boolean(key),
      keyPrefix: key ? `${key.slice(0, 8)}...` : "missing",
      senderEmail: sender,
    },
  });
}
