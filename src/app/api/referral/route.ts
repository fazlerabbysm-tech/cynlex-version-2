import { NextRequest, NextResponse } from "next/server";
import { createSubmission } from "@/lib/submissions";
import { escapeHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
import { verifyTurnstileToken } from "@/lib/turnstile";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      referralNote,
      mathAnswer,
      mathExpected,
      turnstileToken,
    } = body;

    if (
      mathExpected === undefined ||
      mathAnswer === undefined ||
      Number(mathAnswer) !== Number(mathExpected)
    ) {
      return NextResponse.json(
        { success: false, error: "Incorrect verification answer. Please try again." },
        { status: 400 }
      );
    }

    const turnstileCheck = await verifyTurnstileToken(turnstileToken);
    if (!turnstileCheck.valid) {
      return NextResponse.json(
        { success: false, error: turnstileCheck.error },
        { status: 400 }
      );
    }

    if (!name?.trim() || !phone?.trim() || !email?.trim()) {
      return NextResponse.json(
        { success: false, error: "Please fill in your name, phone number, and email address." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    const cleanEmail = email.trim();
    const cleanNote = (referralNote || "").trim();

    const record = await createSubmission({
      type: "referral",
      source: "referral-program",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: "Referral Partner Registration",
      details: cleanNote || "Partner registered to refer clients (20% commission program).",
      meta: { commission: "20%" },
    });

    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #04010A; color: #ffffff; padding: 32px; border-radius: 12px; border: 1px solid #3c1e66;">
        <div style="border-bottom: 2px solid #CA7AFF; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; font-size: 11px; color: #CA7AFF; text-transform: uppercase; letter-spacing: 0.2em;">Refer &amp; Earn Program</p>
          <h1 style="margin: 0; font-size: 22px; color: #ffffff; letter-spacing: -0.02em;">
            New Referral Partner Registration
          </h1>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; width: 150px;">Partner Name</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px; font-weight: 600;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Phone / WhatsApp</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;">${escapeHtml(cleanPhone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #CA7AFF;">${escapeHtml(cleanEmail)}</a></td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #0D031E; border-radius: 8px; border-left: 3px solid #CA7AFF;">
          <p style="margin: 0 0 8px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Client / Referral Note</p>
          <p style="margin: 0; color: #e5e5e5; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(cleanNote || "No specific client noted yet — partner wants to join and refer.")}</p>
        </div>
        <p style="margin-top: 24px; font-size: 11px; color: #71717a;">
          Source: referral-program &middot; ID: ${escapeHtml(record.id)}
        </p>
      </div>
    `;

    const textContent = `New Referral Partner Registration\nName: ${cleanName}\nPhone: ${cleanPhone}\nEmail: ${cleanEmail}\nReferral Note: ${cleanNote || "None"}\nID: ${record.id}`;

    const [teamEmail, clientEmail] = await Promise.all([
      sendCynlexEmail({
        subject: `[Cynlex Referral Partner] ${cleanName} (${cleanPhone})`,
        replyTo: { email: cleanEmail, name: cleanName },
        htmlContent,
        textContent,
      }),
      sendClientConfirmationEmail({
        toEmail: cleanEmail,
        toName: cleanName,
        type: "referral",
        subjectLabel: "Refer & Earn Partner Program",
      }),
    ]);

    if (!teamEmail.sent || !clientEmail.sent) {
      console.error("[Referral Email Delivery]", { teamEmail, clientEmail });
    }

    return NextResponse.json({
      success: true,
      id: record.id,
      source: record.source,
      type: record.type,
      emailDelivery: { team: teamEmail, client: clientEmail },
    });
  } catch (err) {
    console.error("Referral API error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
