import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { checkDbHealth } from "@/lib/db";
import { sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const key = process.env.BREVO_API_KEY?.trim() || "";
  const sender = process.env.BREVO_SENDER_EMAIL?.trim() || "info@cynlex.com";

  const [teamResult, clientResult, dbHealth] = await Promise.all([
    sendCynlexEmail({
      subject: "[Cynlex Test] Team Notification Check",
      htmlContent:
        "<p>This is a live team notification test from <strong>Cynlex Digital</strong> on Hostinger.</p>",
      textContent:
        "This is a live team notification test from Cynlex Digital on Hostinger.",
    }),
    sendClientConfirmationEmail({
      toEmail: "cynlexdigital@gmail.com",
      toName: "Test Submitter",
      type: "contact",
      subjectLabel: "Website Development",
    }),
    checkDbHealth(),
  ]);

  return NextResponse.json({
    success: teamResult.sent && clientResult.sent,
    result: teamResult,
    clientResult,
    dbHealth,
    config: {
      hasApiKey: Boolean(key),
      keyPrefix: key ? `${key.slice(0, 8)}...` : "missing",
      senderEmail: sender,
    },
  });
}
