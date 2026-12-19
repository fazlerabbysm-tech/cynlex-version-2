import { NextRequest, NextResponse } from "next/server";
import { createSubmission } from "@/lib/submissions";
import { buildAdminEmailHtml, sendClientConfirmationEmail, sendCynlexEmail } from "@/lib/email";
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

    const htmlContent = buildAdminEmailHtml({
      badge: "Cynlex Careers",
      title: `New Application — ${cleanRole}`,
      fields: [
        { label: "Applicant", value: cleanName, highlight: true },
        { label: "Role", value: cleanRole, highlight: true },
        { label: "Email", value: cleanEmail, href: `mailto:${cleanEmail}` },
        { label: "Phone / WA", value: cleanPhone, href: `tel:${cleanPhone}` },
        { label: "Uploaded CV", value: `${cleanCvName} (Preview in Admin Dashboard)` },
        ...(cleanPortfolio ? [{ label: "Portfolio", value: cleanPortfolio }] : []),
      ],
      detailsLabel: "Cover Letter",
      detailsText: cleanCover,
      replyEmail: cleanEmail,
      replyName: cleanName,
      source: "careers-page",
      recordId: record.id,
    });

    const textContent = `New Job Application — ${cleanRole}\nApplicant: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone}\nCV File: ${cleanCvName} (Preview in Admin Dashboard)\nPortfolio: ${cleanPortfolio || "N/A"}\n\nCover Letter:\n${cleanCover}`;

    const base64Content = cvData.includes(",") ? cvData.split(",")[1] || "" : cvData;
    const cvAttachments =
      base64Content && base64Content.length <= MAX_CV_BASE64_LENGTH
        ? [{ name: cleanCvName, content: base64Content }]
        : undefined;

    const [teamEmail, clientEmail] = await Promise.all([
      sendCynlexEmail({
        subject: `[Cynlex Careers] ${cleanRole} — ${cleanName}`,
        replyTo: { email: cleanEmail, name: cleanName },
        htmlContent,
        textContent,
        attachments: cvAttachments,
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
