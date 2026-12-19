import { NextRequest, NextResponse } from "next/server";
import { createSubmission } from "@/lib/submissions";
import { buildAdminEmailHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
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

    const htmlContent = buildAdminEmailHtml({
      badge: "Partnership Program",
      title: "New Referral Partner Registration",
      fields: [
        { label: "Partner Name", value: cleanName, highlight: true },
        { label: "Phone / WA", value: cleanPhone, href: `tel:${cleanPhone}` },
        { label: "Email", value: cleanEmail, href: `mailto:${cleanEmail}` },
      ],
      detailsLabel: "Client / Referral Note",
      detailsText:
        cleanNote || "No specific client noted yet — partner wants to join and refer.",
      replyEmail: cleanEmail,
      replyName: cleanName,
      source: "referral-program",
      recordId: record.id,
    });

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
