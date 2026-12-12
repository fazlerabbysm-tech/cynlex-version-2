import { NextRequest, NextResponse } from "next/server";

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
    } = body;

    // 1. Verify math check
    if (parseInt(String(mathAnswer), 10) !== Number(mathExpected)) {
      return NextResponse.json(
        { success: false, error: "Security verification answer is incorrect." },
        { status: 400 }
      );
    }

    // 2. Strictly validate Name, Phone Number, and Email Address
    if (!name?.trim() || !phone?.trim() || !email?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "Your name, phone number, and email address are all required.",
        },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { success: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Structured record ready for future dynamic dashboard / database storage
    const submissionRecord = {
      source: "referral-program",
      type: "referral_partner",
      referrerName: name.trim(),
      referrerPhone: phone.trim(),
      referrerEmail: email.trim(),
      referralNote: (referralNote || "").trim() || "Joining Cynlex Refer & Earn Program",
      submittedAt: new Date().toISOString(),
    };

    const brevoApiKey = process.env.BREVO_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "info@cynlex.com";
    const senderEmail = process.env.BREVO_SENDER_EMAIL || contactEmail;

    // Distinct subject line so Referral submissions stay cleanly separated in inbox
    const adminSubject = `[REFERRAL PROGRAM] New Partner Signup — ${submissionRecord.referrerName} (${submissionRecord.referrerPhone})`;

    const adminHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 22px; background: #0D031E; color: #FFFFFF; border-radius: 14px; border: 1px solid rgba(202, 122, 255, 0.35);">
        <p style="font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #CA7AFF; margin: 0 0 8px 0;">
          Cynlex Digital · Refer &amp; Earn Program
        </p>
        <h2 style="margin: 0 0 18px 0; color: #FFFFFF; border-bottom: 1px solid rgba(202, 122, 255, 0.25); padding-bottom: 12px;">
          New Referral Partner Submission
        </h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
          <tr><td style="padding: 8px 0; color: #CA7AFF; width: 140px; font-weight: bold;">Source:</td><td style="padding: 8px 0; color: #FFFFFF;">Refer &amp; Earn (/refer-and-earn)</td></tr>
          <tr><td style="padding: 8px 0; color: #CA7AFF; font-weight: bold;">Name:</td><td style="padding: 8px 0; color: #FFFFFF;">${submissionRecord.referrerName}</td></tr>
          <tr><td style="padding: 8px 0; color: #CA7AFF; font-weight: bold;">Phone / WhatsApp:</td><td style="padding: 8px 0; color: #FFFFFF;">${submissionRecord.referrerPhone}</td></tr>
          <tr><td style="padding: 8px 0; color: #CA7AFF; font-weight: bold;">Email:</td><td style="padding: 8px 0; color: #FFFFFF;">${submissionRecord.referrerEmail}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px; border-radius: 10px; background: #04010A; border: 1px solid rgba(202, 122, 255, 0.2);">
          <p style="margin: 0 0 6px 0; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #CA7AFF;">Referral Details / Note</p>
          <p style="margin: 0; color: #E5E7EB; white-space: pre-wrap;">${submissionRecord.referralNote}</p>
        </div>
        <p style="margin-top: 18px; font-size: 12px; color: #9CA3AF;">
          Submitted: ${submissionRecord.submittedAt} · Type: ${submissionRecord.type}
        </p>
      </div>
    `;

    const partnerReplyHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #04010A; color: #FFFFFF;">
        <div style="text-align: center; padding: 18px 0;">
          <h1 style="color: #CA7AFF; font-size: 26px; margin: 0; letter-spacing: -0.5px;">CYNLEX DIGITAL</h1>
          <p style="color: #9CA3AF; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; margin-top: 6px;">Refer &amp; Earn Partner Program</p>
        </div>
        <div style="background: #0D031E; border: 1px solid rgba(202, 122, 255, 0.28); border-radius: 14px; padding: 26px;">
          <h2 style="color: #FFFFFF; font-size: 20px; margin: 0 0 12px 0;">Welcome, ${submissionRecord.referrerName}!</h2>
          <p style="color: #D1D5DB; font-size: 15px; line-height: 1.7;">
            Thank you for joining the <strong style="color: #CA7AFF;">Cynlex Digital Refer &amp; Earn Program</strong>.
            We have saved your phone number (<strong style="color: #FFFFFF;">${submissionRecord.referrerPhone}</strong>) and email address so our partnership team can coordinate directly with you.
          </p>
          <p style="color: #D1D5DB; font-size: 15px; line-height: 1.7; margin-top: 12px;">
            Whenever you refer a client, you earn a project profit share — and your commission percentage increases with every successful referral.
          </p>
          <div style="margin-top: 22px; padding-top: 16px; border-top: 1px solid rgba(202, 122, 255, 0.2); font-size: 13px; color: #9CA3AF;">
            <p style="margin: 4px 0;">WhatsApp / Phone: +880 1792112950</p>
            <p style="margin: 4px 0;">Email: info@cynlex.com</p>
            <p style="margin: 4px 0;">Mirpur-1, Dhaka 1216, Bangladesh</p>
          </div>
        </div>
      </div>
    `;

    if (brevoApiKey) {
      const adminRes = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": brevoApiKey,
        },
        body: JSON.stringify({
          sender: { name: "Cynlex Digital — Refer & Earn", email: senderEmail },
          to: [{ email: contactEmail, name: "Cynlex Digital" }],
          replyTo: { email: submissionRecord.referrerEmail, name: submissionRecord.referrerName },
          subject: adminSubject,
          htmlContent: adminHtml,
        }),
      });

      if (!adminRes.ok) {
        const errorText = await adminRes.text();
        console.error("Brevo referral email error:", errorText);
        return NextResponse.json(
          {
            success: false,
            error: "Could not submit right now. Please message us on WhatsApp or email info@cynlex.com.",
          },
          { status: 500 }
        );
      }

      // Confirmation email to the referrer
      await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": brevoApiKey,
        },
        body: JSON.stringify({
          sender: { name: "Cynlex Digital", email: senderEmail },
          to: [{ email: submissionRecord.referrerEmail, name: submissionRecord.referrerName }],
          replyTo: { email: contactEmail, name: "Cynlex Digital" },
          subject: "Welcome to Cynlex Digital — Refer & Earn Program",
          htmlContent: partnerReplyHtml,
        }),
      }).catch((err) => console.error("Brevo referral auto-reply error:", err));
    } else {
      console.log("=== [REFERRAL PROGRAM] SUBMISSION ===");
      console.log(JSON.stringify(submissionRecord, null, 2));
      console.log("=====================================");
    }

    return NextResponse.json({
      success: true,
      source: submissionRecord.source,
      type: submissionRecord.type,
    });
  } catch (error) {
    console.error("Referral form error:", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
