import { NextRequest, NextResponse } from "next/server";
import { createSubmission } from "@/lib/submissions";
import { escapeHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
import { verifyTurnstileToken } from "@/lib/turnstile";

const MAX_CV_BASE64_LENGTH = 6_000_000; // ~4.2 MB binary

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      name,
      email,
      phone,
      role,
      portfolioUrl,
      cvFileName,
      cvMimeType,
      cvData,
      coverLetter,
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

    if (!name?.trim() || !email?.trim() || !phone?.trim() || !role?.trim() || !coverLetter?.trim()) {
      return NextResponse.json(
        { success: false, error: "Please complete all required application fields." },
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

    if (!cvData || typeof cvData !== "string" || !cvFileName) {
      return NextResponse.json(
        { success: false, error: "Please upload your CV / Resume (PDF or DOC/DOCX)." },
        { status: 400 }
      );
    }

    if (cvData.length > MAX_CV_BASE64_LENGTH) {
      return NextResponse.json(
        { success: false, error: "CV file is too large. Maximum size is 4 MB." },
        { status: 400 }
      );
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanRole = role.trim();
    const cleanPortfolio = (portfolioUrl || "").trim();
    const cleanCvName = String(cvFileName).trim();
    const cleanCvMime = String(cvMimeType || "application/pdf").trim();
    const cleanCover = coverLetter.trim();

    const compiledDetails = [
      `Position: ${cleanRole}`,
      `Uploaded CV: ${cleanCvName}`,
      cleanPortfolio ? `Portfolio / LinkedIn: ${cleanPortfolio}` : null,
      "",
      "Cover Letter / Why Cynlex:",
      cleanCover,
    ]
      .filter(Boolean)
      .join("\n");

    const record = await createSubmission({
      type: "careers",
      source: "careers-page",
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      subject: cleanRole,
      details: compiledDetails,
      meta: {
        role: cleanRole,
        cvFileName: cleanCvName,
        cvMimeType: cleanCvMime,
        cvData,
        hasCv: "true",
        ...(cleanPortfolio ? { portfolioUrl: cleanPortfolio } : {}),
      },
    });

    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #04010A; color: #ffffff; padding: 32px; border-radius: 12px; border: 1px solid #3c1e66;">
        <div style="border-bottom: 2px solid #CA7AFF; padding-bottom: 16px; margin-bottom: 24px;">
          <p style="margin: 0 0 6px 0; font-size: 11px; color: #CA7AFF; text-transform: uppercase; letter-spacing: 0.2em;">Cynlex Careers</p>
          <h1 style="margin: 0; font-size: 22px; color: #ffffff; letter-spacing: -0.02em;">
            New Job Application — ${escapeHtml(cleanRole)}
          </h1>
        </div>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em; width: 150px;">Applicant</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px; font-weight: 600;">${escapeHtml(cleanName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Email</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;"><a href="mailto:${escapeHtml(cleanEmail)}" style="color: #CA7AFF;">${escapeHtml(cleanEmail)}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Phone / WhatsApp</td>
            <td style="padding: 10px 0; color: #ffffff; font-size: 15px;">${escapeHtml(cleanPhone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Uploaded CV</td>
            <td style="padding: 10px 0; color: #CA7AFF; font-size: 14px;">${escapeHtml(cleanCvName)} (Preview in Admin Dashboard)</td>
          </tr>
          ${cleanPortfolio ? `
          <tr>
            <td style="padding: 10px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Portfolio</td>
            <td style="padding: 10px 0; color: #CA7AFF; font-size: 14px;">${escapeHtml(cleanPortfolio)}</td>
          </tr>` : ""}
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #0D031E; border-radius: 8px; border-left: 3px solid #CA7AFF;">
          <p style="margin: 0 0 8px 0; color: #a78bfa; font-size: 12px; text-transform: uppercase; letter-spacing: 0.1em;">Cover Letter</p>
          <p style="margin: 0; color: #e5e5e5; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(cleanCover)}</p>
        </div>
        <p style="margin-top: 24px; font-size: 11px; color: #71717a;">
          Source: careers-page &middot; ID: ${escapeHtml(record.id)}
        </p>
      </div>
    `;

    const textContent = `New Job Application — ${cleanRole}\nApplicant: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone}\nCV File: ${cleanCvName} (Preview in Admin Dashboard)\nPortfolio: ${cleanPortfolio || "N/A"}\n\nCover Letter:\n${cleanCover}`;

    const [teamEmail, clientEmail] = await Promise.all([
      sendCynlexEmail({
        subject: `[Cynlex Careers] ${cleanRole} — ${cleanName}`,
        replyTo: { email: cleanEmail, name: cleanName },
        htmlContent,
        textContent,
      }),
      sendClientConfirmationEmail({
        toEmail: cleanEmail,
        toName: cleanName,
        type: "careers",
        subjectLabel: cleanRole,
      }),
    ]);

    if (!teamEmail.sent || !clientEmail.sent) {
      console.error("[Careers Email Delivery]", { teamEmail, clientEmail });
    }

    return NextResponse.json({
      success: true,
      id: record.id,
      emailDelivery: { team: teamEmail, client: clientEmail },
    });
  } catch (err) {
    console.error("Careers API error:", err);
    return NextResponse.json(
      { success: false, error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
